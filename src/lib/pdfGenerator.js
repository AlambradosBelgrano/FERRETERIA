import jsPDF from 'jspdf';
import 'jspdf-autotable';

const addPortada = (doc, title, subtitle, bottomText, footerText, image) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  if (image) {
    try {
      const imgProps = doc.getImageProperties(image);
      doc.addImage(image, imgProps.fileType, 0, 0, pageWidth, pageHeight);
      return; // If image is used, we skip the default text/style unless requested otherwise
    } catch (e) {
      console.error("Error adding cover background image:", e);
    }
  }

  // Dark background for cover (Fallback)
  doc.setFillColor(20, 20, 25);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Decorative element (Gold bar)
  doc.setFillColor(240, 176, 0);
  doc.rect(pageWidth * 0.1, pageHeight * 0.45, pageWidth * 0.8, 2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(40);
  doc.text(title, pageWidth / 2, pageHeight * 0.4, { align: 'center' });

  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(200, 200, 200);
  doc.text(subtitle, pageWidth / 2, pageHeight * 0.52, { align: 'center' });

  doc.setFontSize(12);
  doc.text(bottomText, pageWidth / 2, pageHeight * 0.85, { align: 'center' });

  doc.setFontSize(10);
  doc.setTextColor(150, 150, 150);
  doc.text(footerText, pageWidth / 2, pageHeight - 15, { align: 'center' });
};

const addCategoryPortada = (doc, categoryImage) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  if (categoryImage) {
    try {
      const imgProps = doc.getImageProperties(categoryImage);
      const aspectRatio = imgProps.width / imgProps.height;
      let imgWidth = pageWidth;
      let imgHeight = pageHeight;

      if (aspectRatio > pageWidth / pageHeight) {
        imgHeight = pageWidth / aspectRatio;
      } else {
        imgWidth = pageHeight * aspectRatio;
      }

      const x = (pageWidth - imgWidth) / 2;
      const y = (pageHeight - imgHeight) / 2;

      // Fill background to black for nice transition
      doc.setFillColor(0, 0, 0);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');

      doc.addImage(categoryImage, imgProps.fileType, x, y, imgWidth, imgHeight);
    } catch (e) {
      console.error("Error adding category cover image:", e);
    }
  }
};

const addPageHeader = (doc, companyInfo) => {
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header background subtle line
  doc.setDrawColor(240, 176, 0);
  doc.setLineWidth(0.8);
  doc.line(10, 25, pageWidth - 10, 25);

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(40, 40, 40);
  doc.text(companyInfo.name, 10, 12);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text(companyInfo.address, 10, 17);
  doc.text(companyInfo.email, 10, 22);

  doc.text(`Tel: ${companyInfo.phone}`, pageWidth - 10, 12, { align: 'right' });

  const today = new Date();
  const dateString = today.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  doc.text(`Fecha: ${dateString}`, pageWidth - 10, 17, { align: 'right' });
};

const addPageFooter = (doc, pageNum, totalPages) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setDrawColor(240, 176, 0);
  doc.setLineWidth(0.5);
  doc.line(10, pageHeight - 15, pageWidth - 10, pageHeight - 15);

  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text(`Página ${pageNum} de ${totalPages}`, pageWidth / 2, pageHeight - 10, { align: 'center' });

  doc.setFont("helvetica", "bold");
  doc.text("PRECIOS MAS IVA", 10, pageHeight - 10);
};

export const generatePdfWithCovers = async ({ excelData, companyInfo, images }) => {
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  const coverPageNumbers = new Set();

  // Page 1: Portada Principal
  addPortada(
    doc,
    "ALAMBRADOS BELGRANO",
    "LISTA DE PRECIOS MAYORISTA - LOS MEJORES PRECIOS DEL MERCADO",
    "FÁBRICA DE ALAMBRES TEJIDOS Y POSTES DE HORMIGÓN",
    "LOS VALORES NO INCLUYEN IVA",
    images.mainCover
  );
  coverPageNumbers.add(1);

  // Group data by CATEGORIA -> SUBCATEGORIA
  const groupedData = excelData.reduce((acc, item) => {
    const cat = item.categoria || 'GENERAL';
    const sub = item.subcategoria || 'VARIOS';
    if (!acc[cat]) acc[cat] = {};
    if (!acc[cat][sub]) acc[cat][sub] = [];
    acc[cat][sub].push(item);
    return acc;
  }, {});

  const currencyFormatter = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });

  for (const category in groupedData) {
    const catImage = images[category];
    if (catImage) {
      doc.addPage();
      addCategoryPortada(doc, catImage);
      coverPageNumbers.add(doc.internal.getNumberOfPages());
    }

    doc.addPage();
    addPageHeader(doc, companyInfo);

    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(240, 176, 0);
    doc.text(category.toUpperCase(), 10, 40);

    let currentY = 45;

    for (const subcategory in groupedData[category]) {
      const products = groupedData[category][subcategory];

      if (currentY + 40 > 270) {
        doc.addPage();
        addPageHeader(doc, companyInfo);
        currentY = 35;
      }

      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(60, 60, 60);
      doc.text(subcategory.toUpperCase(), 10, currentY);
      currentY += 5;

      const tableBody = products.map(p => [
        p.producto,
        currencyFormatter.format(p.precio || 0)
      ]);

      const imgKey = `${category}_${subcategory}`.replace(/\s+/g, '_');
      let subImage = images[imgKey] || images[subcategory];

      const tableStartY = currentY;
      doc.autoTable({
        head: [['Producto', 'Precio']],
        body: tableBody,
        startY: currentY,
        theme: 'striped',
        headStyles: { fillColor: [20, 20, 25], textColor: [255, 255, 255], fontStyle: 'bold' },
        styles: { fontSize: 9, cellPadding: 2 },
        columnStyles: {
          1: { halign: 'right', cellWidth: 40 }
        },
        margin: { left: 10, right: subImage ? 60 : 10 },
        tableWidth: subImage ? 140 : 190,
        didDrawPage: (data) => {
          if (data.pageNumber > 1 && !coverPageNumbers.has(data.pageNumber)) {
            addPageHeader(doc, companyInfo);
          }
        }
      });

      if (subImage) {
        try {
          const tableFinalY = doc.lastAutoTable.finalY;
          const tableHeight = tableFinalY - tableStartY;
          
          const imgProps = doc.getImageProperties(subImage);
          const aspectRatio = imgProps.width / imgProps.height;
          
          const maxImgWidth = 45;
          const maxImgHeight = Math.max(45, tableHeight); // Allow it to be at least 45 or table height
          
          let drawWidth = maxImgWidth;
          let drawHeight = maxImgWidth / aspectRatio;
          
          // Limit height but keep aspect ratio
          const limitHeight = Math.min(maxImgHeight, 60); // Cap extreme heights
          if (drawHeight > limitHeight) {
            drawHeight = limitHeight;
            drawWidth = drawHeight * aspectRatio;
          }
          
          // Re-limit width if it exceeded the 45mm space
          if (drawWidth > maxImgWidth) {
            drawWidth = maxImgWidth;
            drawHeight = drawWidth / aspectRatio;
          }

          // Horizontal Centering (Space from 150 to 200 = 50mm wide)
          const availableSpaceWidth = 50;
          const spaceStartX = pageWidth - 60;
          const imgX = spaceStartX + (availableSpaceWidth - drawWidth) / 2;

          // Vertical Centering within table height
          const imgY = tableStartY + (tableHeight - drawHeight) / 2;

          doc.addImage(subImage, imgProps.fileType, imgX, imgY, drawWidth, drawHeight);
        } catch (e) {
          const imgX = pageWidth - 55;
          doc.setDrawColor(200, 200, 200);
          doc.rect(imgX, currentY, 45, 45);
          doc.setFontSize(8);
          doc.text("IMAGEN", imgX + 22.5, currentY + 25, { align: 'center' });
        }
      }

      currentY = doc.lastAutoTable.finalY + 15;
    }
  }

  const totalPages = doc.internal.getNumberOfPages();
  let contentPageCounter = 0;
  const totalContentPages = totalPages - coverPageNumbers.size;

  for (let i = 1; i <= totalPages; i++) {
    if (!coverPageNumbers.has(i)) {
      contentPageCounter++;
      doc.setPage(i);
      addPageFooter(doc, contentPageCounter, totalContentPages);
    }
  }

  const filename = `Catalogo_AlambradosBelgrano.pdf`;
  doc.save(filename);
};