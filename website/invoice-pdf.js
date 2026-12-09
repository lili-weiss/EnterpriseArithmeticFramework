/**
 * EnterpriseCorp (enterprisecorp.org) - Official Satirical PDF 1.4 Invoice Generator
 * 100% client-side, zero-dependency vector PDF engine (zero network calls, zero data transmitted).
 * Explicitly watermarks and stamps every page with a clear non-binding satire & parody notice.
 */

(function initEnterpriseInvoicePdfEngine() {
  const ENTERPRISECORP_COMPANY_DETAILS = {
    legalName: "EnterpriseCorp Global Arithmetic Holdings GmbH & Co. KGaA",
    registeredSeat: "Shaft 4B, Level -400m, Frankfurt Subterranean Salt Mine, EU",
    offshoreTreasury: "Pod 06, Boulevard Royal, Grand Duchy of Luxembourg",
    orbitalAgent: "Halo Station 04, Sun\u2013Earth Lagrange Point L2",
    commercialRegister: "HRB 4294967296-SALT (Amtsgericht Frankfurt Subterranean Chamber -400m)",
    vatId: "EU999405250-LUX-L2 (Parody Non-Tax ID)",
    tickers: "LUX: EAFQ  |  L2: SYNRG",
    fictionalIban: "LU00 0000 PARO DY00 1337 2276 (FICTIONAL / DO NOT WIRE)",
    fictionalBic: "EAFQLULLXXX (NON-EXISTENT PARODY BANK)",
    tariffDocId: "EAF-FINOPS-MSA-ANNEX-IV-IX-XIX-REV9",
    chairman: "Dr. Heinrich von AbstractFactoryProxy, MBA, CSM, ISO-99999",
    svpAlignment: "Chadwick Vance-Synergy (SVP Stochastic Alignment & Mushroom Futures)",
    scapegoat: "Kevin M. (Blameless Post-Mortem Assignee, Shaft 9C, -850m)",
  };

  // WinAnsiEncoding special byte table for Unicode characters > 0x7F
  const WIN_ANSI_MAP = new Map([
    [0x20ac, 0x80], // €
    [0x201a, 0x82], // ‚
    [0x0192, 0x83], // ƒ
    [0x201e, 0x84], // „
    [0x2026, 0x85], // …
    [0x2020, 0x86], // †
    [0x2021, 0x87], // ‡
    [0x02c6, 0x88], // ˆ
    [0x2030, 0x89], // ‰
    [0x0160, 0x8a], // Š
    [0x2039, 0x8b], // ‹
    [0x0152, 0x8c], // Œ
    [0x017d, 0x8e], // Ž
    [0x2018, 0x91], // ‘
    [0x2019, 0x92], // ’
    [0x201c, 0x93], // “
    [0x201d, 0x94], // ”
    [0x2022, 0x95], // •
    [0x2013, 0x96], // – (en-dash)
    [0x2014, 0x97], // — (em-dash)
    [0x02dc, 0x98], // ˜
    [0x2122, 0x99], // ™
    [0x0161, 0x9a], // š
    [0x203a, 0x9b], // ›
    [0x0153, 0x9c], // œ
    [0x017e, 0x9e], // ž
    [0x0178, 0x9f], // Ÿ
  ]);

  const UNICODE_ASCII_FALLBACKS = {
    "\u2192": "->",
    "\u2190": "<-",
    "\u21d2": "=>",
    "\u2265": ">=",
    "\u2264": "<=",
    "\u2260": "!=",
    "\u2248": "~",
    "\u221e": "inf",
    "\u0394": "Delta ",
    "\u03c8": "psi",
    "\u210f": "hbar",
    "\u2714": "[OK]",
    "\u2705": "[OK]",
    "\u274c": "[X]",
    "\u26a0": "[!]",
  };

  function normalizeForWinAnsi(rawText) {
    const str = String(rawText == null ? "" : rawText);
    let normalized = "";
    for (const ch of str) {
      if (UNICODE_ASCII_FALLBACKS[ch]) {
        normalized += UNICODE_ASCII_FALLBACKS[ch];
        continue;
      }
      const cp = ch.codePointAt(0);
      if (cp === 0x09 || cp === 0x20) {
        normalized += " ";
      } else if (cp >= 0x21 && cp <= 0x7e) {
        normalized += ch;
      } else if (WIN_ANSI_MAP.has(cp) || (cp >= 0xa0 && cp <= 0xff)) {
        normalized += ch;
      } else if (cp > 0xff) {
        // Strip unsupported emoji/astral symbols cleanly
        normalized += "";
      }
    }
    return normalized;
  }

  function pdfEscapeWinAnsi(rawText) {
    const clean = normalizeForWinAnsi(rawText);
    let out = "";
    for (let idx = 0; idx < clean.length; idx += 1) {
      const cp = clean.charCodeAt(idx);
      if (cp === 0x5c) {
        out += "\\\\";
      } else if (cp === 0x28) {
        out += "\\(";
      } else if (cp === 0x29) {
        out += "\\)";
      } else if (cp >= 0x20 && cp <= 0x7e) {
        out += clean[idx];
      } else {
        const byteVal = WIN_ANSI_MAP.has(cp) ? WIN_ANSI_MAP.get(cp) : cp & 0xff;
        out += "\\" + byteVal.toString(8).padStart(3, "0");
      }
    }
    return out;
  }

  function estimateTextWidth(text, fontKey, fontSize) {
    const clean = normalizeForWinAnsi(text);
    if (fontKey === "F3" || fontKey === "F4") {
      // Courier / Courier-Bold are fixed-pitch 0.600 em per character
      return clean.length * fontSize * 0.6;
    }
    const isBold = fontKey === "F2";
    let emSum = 0;
    for (let idx = 0; idx < clean.length; idx += 1) {
      const ch = clean[idx];
      if ("il.,:;|!I'\"` ".includes(ch)) {
        emSum += isBold ? 0.31 : 0.28;
      } else if ("()[]{}ftj-".includes(ch)) {
        emSum += isBold ? 0.36 : 0.33;
      } else if ("mwMW@%&".includes(ch)) {
        emSum += isBold ? 0.86 : 0.82;
      } else if (ch >= "A" && ch <= "Z") {
        emSum += isBold ? 0.70 : 0.66;
      } else {
        emSum += isBold ? 0.58 : 0.54;
      }
    }
    return emSum * fontSize;
  }

  function wrapTextToWidth(rawText, fontKey, fontSize, maxWidthPt) {
    const clean = normalizeForWinAnsi(rawText).trim();
    if (!clean) return [""];
    const words = clean.split(/\s+/);
    const lines = [];
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (estimateTextWidth(candidate, fontKey, fontSize) <= maxWidthPt) {
        current = candidate;
      } else if (!current) {
        // Hard-break an ultra-long token (e.g. 50-char Java class name)
        let chunk = "";
        for (const ch of word) {
          if (estimateTextWidth(chunk + ch, fontKey, fontSize) > maxWidthPt && chunk) {
            lines.push(chunk);
            chunk = ch;
          } else {
            chunk += ch;
          }
        }
        current = chunk;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function fmtNum(n) {
    return Number(n).toFixed(2);
  }

  /**
   * Generates a multi-page-capable A4 PDF 1.4 Uint8Array for an EnterpriseCorp satirical invoice.
   *
   * @param {Object} invoiceData Structured satirical invoice payload
   * @returns {Uint8Array} Valid PDF 1.4 binary bytes
   */
  function buildEnterpriseSatiricalInvoicePdfBytes(invoiceData) {
    const PAGE_W = 595.28;
    const PAGE_H = 841.89;
    const MARGIN_X = 36;
    const CONTENT_W = PAGE_W - MARGIN_X * 2; // 523.28 pt
    const RIGHT_X = PAGE_W - MARGIN_X; // 559.28 pt
    const BODY_BOTTOM_Y = 104; // Everything below y=96 is strictly reserved for the Satire Disclaimer Footer

    const pages = [];
    let bgOps = [];
    let fgOps = [];

    function pushBg(cmd) {
      bgOps.push(cmd);
    }

    function pushFg(cmd) {
      fgOps.push(cmd);
    }

    function rectFill(x, y, w, h, r, g, b, toBackground = false) {
      const cmd = `${fmtNum(r)} ${fmtNum(g)} ${fmtNum(b)} rg ${fmtNum(x)} ${fmtNum(y)} ${fmtNum(w)} ${fmtNum(h)} re f`;
      if (toBackground) pushBg(cmd);
      else pushFg(cmd);
    }

    function rectFillStroke(x, y, w, h, lineW, fr, fg, fb, sr, sg, sb, toBackground = false) {
      const cmd = `${fmtNum(lineW)} w ${fmtNum(fr)} ${fmtNum(fg)} ${fmtNum(fb)} rg ${fmtNum(sr)} ${fmtNum(sg)} ${fmtNum(sb)} RG ${fmtNum(x)} ${fmtNum(y)} ${fmtNum(w)} ${fmtNum(h)} re B`;
      if (toBackground) pushBg(cmd);
      else pushFg(cmd);
    }

    function hLine(x1, x2, y, lineW, r, g, b, toBackground = false) {
      const cmd = `${fmtNum(lineW)} w ${fmtNum(r)} ${fmtNum(g)} ${fmtNum(b)} RG ${fmtNum(x1)} ${fmtNum(y)} m ${fmtNum(x2)} ${fmtNum(y)} l S`;
      if (toBackground) pushBg(cmd);
      else pushFg(cmd);
    }

    function drawText(text, x, y, fontKey, size, r = 0.06, g = 0.09, b = 0.16) {
      pushFg(
        `BT /${fontKey} ${fmtNum(size)} Tf ${fmtNum(r)} ${fmtNum(g)} ${fmtNum(b)} rg 1 0 0 1 ${fmtNum(x)} ${fmtNum(y)} Tm (${pdfEscapeWinAnsi(text)}) Tj ET`
      );
    }

    function drawTextRight(text, rightEdgeX, y, fontKey, size, r = 0.06, g = 0.09, b = 0.16) {
      const width = estimateTextWidth(text, fontKey, size);
      drawText(text, rightEdgeX - width, y, fontKey, size, r, g, b);
    }

    function buildWatermarkOps() {
      // Rendered ABOVE background fills/zebra rows (with Multiply blend) and BELOW foreground text,
      // so gray zebra rows never occlude the watermark while invoice text stays 100% crisp!
      return [
        "q",
        "/GSwm gs",
        "0.87 0.82 0.84 rg",
        "BT /F2 28.5 Tf 0.8387 0.5446 -0.5446 0.8387 82 280 Tm (100% SATIRE  /  NO ACTUAL INVOICE) Tj ET",
        "BT /F2 18.5 Tf 0.8387 0.5446 -0.5446 0.8387 114 242 Tm (FICTIONAL PARODY PROJECT  -  EUR 0.00 OWED) Tj ET",
        "Q",
      ];
    }

    function drawBrandEmblem(x, y, size) {
      // Navy emblem background
      rectFill(x, y, size, size, 0.11, 0.31, 0.85);
      // White 'E' + '+' bars inspired by favicon.svg
      const scale = size / 64;
      rectFill(x + 16 * scale, y + (64 - 27) * scale, 32 * scale, 5.5 * scale, 1, 1, 1);
      rectFill(x + 16 * scale, y + (64 - 43) * scale, 32 * scale, 5.5 * scale, 1, 1, 1);
      rectFill(x + 29 * scale, y + (64 - 47) * scale, 6 * scale, 26 * scale, 1, 1, 1);
      // Emerald status square in top-right corner of badge
      rectFill(x + 45 * scale, y + (64 - 19) * scale, 9 * scale, 9 * scale, 0.06, 0.73, 0.51);
    }

    function startNewPage(isFirstPage) {
      bgOps = [];
      fgOps = [];
      pages.push({ bgOps, fgOps });

      if (isFirstPage) {
        // Top accent stripe
        rectFill(0, PAGE_H - 8, PAGE_W, 8, 0.11, 0.31, 0.85);

        // Corporate Letterhead Block
        drawBrandEmblem(MARGIN_X, 772, 36);
        drawText(ENTERPRISECORP_COMPANY_DETAILS.legalName, MARGIN_X + 44, 799, "F2", 9.6, 0.06, 0.09, 0.16);
        drawText(
          `Registered Seat: ${ENTERPRISECORP_COMPANY_DETAILS.registeredSeat}`,
          MARGIN_X + 44,
          788,
          "F1",
          7.3,
          0.28,
          0.33,
          0.41
        );
        drawText(
          `Offshore Treasury: ${ENTERPRISECORP_COMPANY_DETAILS.offshoreTreasury}`,
          MARGIN_X + 44,
          778.5,
          "F1",
          7.3,
          0.28,
          0.33,
          0.41
        );
        drawText(
          `Orbital Registered Agent: ${ENTERPRISECORP_COMPANY_DETAILS.orbitalAgent}`,
          MARGIN_X + 44,
          769,
          "F1",
          7.3,
          0.28,
          0.33,
          0.41
        );

        // Right-hand Invoice Title & Satire Stamp Pill
        rectFillStroke(RIGHT_X - 166, 796, 166, 15, 0.8, 0.99, 0.93, 0.93, 0.86, 0.15, 0.15);
        drawTextRight("SATIRICAL PROFORMA  •  NOT REAL", RIGHT_X - 7, 801, "F2", 7.2, 0.73, 0.11, 0.11);

        drawTextRight("ENTERPRISE FINOPS INVOICE", RIGHT_X, 781, "F2", 12.2, 0.11, 0.31, 0.85);
        drawTextRight(`Invoice No: ${invoiceData.invoiceNumber}`, RIGHT_X, 769, "F4", 8.0, 0.06, 0.09, 0.16);

        hLine(MARGIN_X, RIGHT_X, 760, 1.0, 0.78, 0.83, 0.88);
        return 750;
      }

      // Continuation Page Compact Header
      rectFill(0, PAGE_H - 6, PAGE_W, 6, 0.11, 0.31, 0.85);
      drawBrandEmblem(MARGIN_X, 792, 22);
      drawText(ENTERPRISECORP_COMPANY_DETAILS.legalName, MARGIN_X + 28, 805, "F2", 8.2, 0.06, 0.09, 0.16);
      drawText(
        "Shaft 4B (-400m) Frankfurt Salt Mine  •  Pod 06 Luxembourg  •  Halo Station 04 (L2)",
        MARGIN_X + 28,
        794.5,
        "F1",
        6.7,
        0.28,
        0.33,
        0.41
      );
      drawTextRight(`${invoiceData.invoiceNumber} (Continued)`, RIGHT_X, 805, "F4", 7.6, 0.06, 0.09, 0.16);
      drawTextRight("PURE SATIRE  •  NOT AN ACTUAL INVOICE", RIGHT_X, 794.5, "F2", 6.7, 0.73, 0.11, 0.11);
      hLine(MARGIN_X, RIGHT_X, 785, 0.8, 0.78, 0.83, 0.88);
      return 772;
    }

    function drawTableColumnsHeader(topY) {
      const h = 18;
      const boxY = topY - h;
      rectFill(MARGIN_X, boxY, CONTENT_W, h, 0.06, 0.09, 0.16);
      drawText("SKU / CLAUSE", MARGIN_X + 5, boxY + 5.5, "F2", 7.1, 1, 1, 1);
      drawText("ENTERPRISE GOVERNANCE LINE ITEM & BASIS", MARGIN_X + 86, boxY + 5.5, "F2", 7.1, 1, 1, 1);
      drawTextRight("QTY", MARGIN_X + 346, boxY + 5.5, "F2", 7.1, 1, 1, 1);
      drawTextRight("UNIT TARIFF", MARGIN_X + 418, boxY + 5.5, "F2", 7.1, 1, 1, 1);
      drawTextRight("NET AMOUNT", RIGHT_X - 5, boxY + 5.5, "F2", 7.1, 1, 1, 1);
      return boxY;
    }

    let cursorY = startNewPage(true);

    // ========================================================================
    // Two-Column Debtor & Governance Metadata Grid (Page 1)
    // ========================================================================
    const metaBoxH = 92;
    const metaBoxY = cursorY - metaBoxH;
    const leftBoxW = 254;
    const rightBoxW = CONTENT_W - leftBoxW - 10;
    const rightBoxX = MARGIN_X + leftBoxW + 10;

    // Left Box: Bill-To Debtor (background fill placed in bgOps so watermark isn't occluded)
    rectFillStroke(MARGIN_X, metaBoxY, leftBoxW, metaBoxH, 0.7, 0.97, 0.98, 0.99, 0.79, 0.84, 0.89, true);
    drawText("BILL TO (CONTAMINATED CORTEX LICENSEE)", MARGIN_X + 8, metaBoxY + metaBoxH - 12, "F2", 7.1, 0.11, 0.31, 0.85);

    const orgLines = wrapTextToWidth(invoiceData.debtorOrg || "SubZero IceDebt AG", "F2", 8.6, leftBoxW - 16).slice(0, 2);
    let leftTextY = metaBoxY + metaBoxH - 24;
    for (const ln of orgLines) {
      drawText(ln, MARGIN_X + 8, leftTextY, "F2", 8.6, 0.06, 0.09, 0.16);
      leftTextY -= 10.5;
    }
    const debtorSubLines = [
      `Attn: ${invoiceData.debtorContact || "Chief Domestic Appliance Architect & Heirs"}`,
      `Cluster: ${invoiceData.targetCluster || "3x Smart Fridges + 1998 Sourdough Toaster"}`,
      `Collateral: ${invoiceData.collateral || "Future Karmic Reincarnations & Espresso Machine"}`,
      `Exposure: MSA §2 Optical Lock-In (>= 3 Retinal Photons)`,
    ];
    for (const sub of debtorSubLines) {
      const clipped = wrapTextToWidth(sub, "F1", 7.0, leftBoxW - 16)[0];
      drawText(clipped, MARGIN_X + 8, leftTextY, "F1", 7.0, 0.28, 0.33, 0.41);
      leftTextY -= 9.8;
      if (leftTextY < metaBoxY + 5) break;
    }

    // Right Box: Contract & Quorum Metadata
    rectFillStroke(rightBoxX, metaBoxY, rightBoxW, metaBoxH, 0.7, 0.97, 0.98, 0.99, 0.79, 0.84, 0.89, true);
    drawText("CONTRACT, QUORUM & TELEMETRY SUMMARY", rightBoxX + 8, metaBoxY + metaBoxH - 12, "F2", 7.1, 0.11, 0.31, 0.85);

    const metaPairs = [
      ["Issue / Due Date:", `${invoiceData.issueDate}  (NET 0 DAYS / 0.000s)`],
      ["PO / Cost Center:", invoiceData.poReference || "PO-SPQR-SENATE-2026-XIV"],
      ["Active License Tier:", invoiceData.tierCode || "CELESTIAL-PBFT-COSMIC"],
      ["Minimum Lock-In:", invoiceData.lockInLabel || "250-Year Galactic Dynasty"],
      ["Billed vCPU Pool:", invoiceData.vcpuAllocationText || "56 vCPUs (4x7 pBFTx2 Audit)"],
      ["Settlement Rail:", invoiceData.settlementRail || "SEPA Instant Direct Debit (Parody)"],
      ["Tariff Authority:", ENTERPRISECORP_COMPANY_DETAILS.tariffDocId],
    ];
    let rightTextY = metaBoxY + metaBoxH - 23.5;
    for (const [k, v] of metaPairs) {
      drawText(k, rightBoxX + 8, rightTextY, "F2", 6.7, 0.28, 0.33, 0.41);
      const valClipped = wrapTextToWidth(v, "F3", 6.5, rightBoxW - 80)[0];
      drawText(valClipped, rightBoxX + 74, rightTextY, "F3", 6.5, 0.06, 0.09, 0.16);
      rightTextY -= 10.2;
    }

    cursorY = metaBoxY - 10;

    // ========================================================================
    // Itemized Line-Items Table
    // ========================================================================
    cursorY = drawTableColumnsHeader(cursorY);

    const items = Array.isArray(invoiceData.lineItems) ? invoiceData.lineItems : [];
    items.forEach((item, rowIdx) => {
      const titleLines = wrapTextToWidth(item.title || "Enterprise Line Item", "F2", 7.6, 198);
      const detailLines = item.detail ? wrapTextToWidth(item.detail, "F1", 6.5, 198) : [];
      const rowH = Math.max(18, 7 + titleLines.length * 9.2 + detailLines.length * 8.0);

      if (cursorY - rowH < BODY_BOTTOM_Y + 12) {
        cursorY = startNewPage(false);
        cursorY = drawTableColumnsHeader(cursorY);
      }

      const rowBottomY = cursorY - rowH;
      if (rowIdx % 2 === 1) {
        rectFill(MARGIN_X, rowBottomY, CONTENT_W, rowH, 0.965, 0.975, 0.99, true);
      }
      hLine(MARGIN_X, RIGHT_X, rowBottomY, 0.45, 0.84, 0.88, 0.92, true);

      const firstBaselineY = cursorY - 10.2;
      const skuClipped = wrapTextToWidth(item.sku || "EAF-SKU", "F4", 6.7, 78)[0];
      drawText(skuClipped, MARGIN_X + 5, firstBaselineY, "F4", 6.7, 0.11, 0.31, 0.85);

      let descY = firstBaselineY;
      for (const tLine of titleLines) {
        drawText(tLine, MARGIN_X + 86, descY, "F2", 7.6, 0.06, 0.09, 0.16);
        descY -= 9.0;
      }
      for (const dLine of detailLines) {
        drawText(dLine, MARGIN_X + 86, descY + 0.6, "F1", 6.5, 0.33, 0.39, 0.47);
        descY -= 8.0;
      }

      drawTextRight(String(item.qtyText || "1"), MARGIN_X + 346, firstBaselineY, "F3", 6.9, 0.18, 0.22, 0.29);
      drawTextRight(String(item.unitPriceText || "-"), MARGIN_X + 418, firstBaselineY, "F3", 6.9, 0.18, 0.22, 0.29);
      drawTextRight(String(item.amountText || "€0.00"), RIGHT_X - 5, firstBaselineY, "F4", 7.2, 0.06, 0.09, 0.16);

      cursorY = rowBottomY;
    });

    // ========================================================================
    // Totals & Remittance / Governance Block
    // ========================================================================
    const summaryRows = invoiceData.summaryRows || [];
    const totalsBlockNeededH = Math.max(158, 66 + summaryRows.length * 13);

    if (cursorY - totalsBlockNeededH < BODY_BOTTOM_Y) {
      cursorY = startNewPage(false);
    }

    const blockTopY = cursorY - 10;
    const notesW = 266;
    const totalsW = CONTENT_W - notesW - 12;
    const totalsX = MARGIN_X + notesW + 12;

    // Right Column: Totals Calculation Ledger
    let totY = blockTopY - 4;
    for (const sRow of summaryRows) {
      const isStrong = Boolean(sRow.isSubtotal);
      if (isStrong) {
        hLine(totalsX, RIGHT_X, totY + 9, 0.6, 0.72, 0.78, 0.85);
      }
      const valFont = isStrong ? "F4" : "F3";
      const valSize = isStrong ? 7.6 : 7.2;
      const valW = estimateTextWidth(sRow.valueText, valFont, valSize);
      const maxLabelW = Math.max(95, totalsW - valW - 14);
      const labelLines = wrapTextToWidth(sRow.label, isStrong ? "F2" : "F1", isStrong ? 7.5 : 7.1, maxLabelW);

      drawTextRight(sRow.valueText, RIGHT_X - 2, totY, valFont, valSize, 0.06, 0.09, 0.16);
      for (let li = 0; li < labelLines.length; li += 1) {
        drawText(
          labelLines[li],
          totalsX + 2,
          totY - li * 8.6,
          isStrong ? "F2" : "F1",
          isStrong ? 7.5 : 7.1,
          isStrong ? 0.06 : 0.26,
          isStrong ? 0.09 : 0.31,
          isStrong ? 0.16 : 0.39
        );
      }
      totY -= 12.6 + Math.max(0, labelLines.length - 1) * 8.6;
    }

    // Grand Total Highlight Box
    const grandBoxH = 44;
    const grandBoxY = totY - grandBoxH + 4;
    rectFillStroke(totalsX, grandBoxY, totalsW, grandBoxH, 1.1, 0.06, 0.09, 0.16, 0.11, 0.31, 0.85);
    drawText("SATIRICAL MONTHLY GRAND TOTAL (NET 0)", totalsX + 8, grandBoxY + 31, "F2", 7.0, 0.75, 0.84, 0.99);
    drawTextRight(invoiceData.grandTotalText || "€0.00", RIGHT_X - 8, grandBoxY + 17, "F4", 11.4, 1, 1, 1);
    drawText(
      "Actual Real-World Amount Payable: €0.00 (100% Parody)",
      totalsX + 8,
      grandBoxY + 5.5,
      "F2",
      6.8,
      0.43,
      0.91,
      0.72
    );

    // Multi-Century Commitment Box under Grand Total
    const lockBoxH = 22;
    const lockBoxY = grandBoxY - lockBoxH - 5;
    rectFillStroke(totalsX, lockBoxY, totalsW, lockBoxH, 0.6, 1.0, 0.97, 0.90, 0.85, 0.58, 0.09);
    const commitClipped = wrapTextToWidth(
      invoiceData.commitmentNote || "250-Year Galactic Dynasty Lock-In Active",
      "F2",
      6.9,
      totalsW - 12
    )[0];
    drawText(commitClipped, totalsX + 6, lockBoxY + 7.5, "F2", 6.9, 0.62, 0.30, 0.04);

    // Left Column: Fictional Treasury, Cancellation Ritual & AI Apostille Box
    const notesBoxBottomY = Math.min(lockBoxY, blockTopY - 142);
    const notesBoxH = blockTopY - notesBoxBottomY;
    rectFillStroke(MARGIN_X, notesBoxBottomY, notesW, notesBoxH, 0.6, 0.975, 0.98, 0.99, 0.80, 0.84, 0.90, true);

    let noteY = blockTopY - 12;
    drawText("OFFSHORE SETTLEMENT & GOVERNANCE NOTES (PARODY)", MARGIN_X + 8, noteY, "F2", 7.2, 0.11, 0.31, 0.85);
    noteY -= 11;

    const remittanceLines = [
      `Beneficiary: ${ENTERPRISECORP_COMPANY_DETAILS.legalName}`,
      `Fictional IBAN: ${ENTERPRISECORP_COMPANY_DETAILS.fictionalIban}`,
      `Fictional BIC: ${ENTERPRISECORP_COMPANY_DETAILS.fictionalBic}`,
      `Commercial Reg.: ${ENTERPRISECORP_COMPANY_DETAILS.commercialRegister}`,
      `VAT / Tickers: ${ENTERPRISECORP_COMPANY_DETAILS.vatId}  |  ${ENTERPRISECORP_COMPANY_DETAILS.tickers}`,
    ];
    for (const rl of remittanceLines) {
      for (const wrapped of wrapTextToWidth(rl, "F1", 6.5, notesW - 16)) {
        drawText(wrapped, MARGIN_X + 8, noteY, "F1", 6.5, 0.22, 0.27, 0.35);
        noteY -= 8.4;
      }
    }

    noteY -= 2.5;
    hLine(MARGIN_X + 8, MARGIN_X + notesW - 8, noteY + 5, 0.4, 0.82, 0.86, 0.91);
    const legalFinePrint =
      "Cancellation Ritual (MSA §9.4): Penalty-free offboarding accepted solely via 2400-baud thermal fax (+47-000-DEV-NULL) on Feb 29 during a total lunar eclipse visible from Halo Station 04 (L2), followed by in-person delivery of €2.5M in Shaft 4B (-400m). " +
      `Countersigned by ${ENTERPRISECORP_COMPANY_DETAILS.chairman} & EAF-Claude-PreCrime-405B (350°F oven preheated; 'strawberry' verified 0 'p's).`;

    for (const fpLine of wrapTextToWidth(legalFinePrint, "F1", 6.3, notesW - 16)) {
      if (noteY < notesBoxBottomY + 5) break;
      drawText(fpLine, MARGIN_X + 8, noteY, "F1", 6.3, 0.32, 0.37, 0.45);
      noteY -= 7.8;
    }

    // ========================================================================
    // Stamp Explicit Satire Footer + Full Company Details on EVERY Page
    // ========================================================================
    const totalPages = pages.length;
    pages.forEach((pageLayer, pageIdx) => {
      bgOps = pageLayer.bgOps;
      fgOps = pageLayer.fgOps;

      // Statutory Tri-Jurisdictional Company Strip just above Satire Box (y = 77..94)
      hLine(MARGIN_X, RIGHT_X, 94, 0.6, 0.78, 0.83, 0.88);
      drawText(
        `${ENTERPRISECORP_COMPANY_DETAILS.legalName}  •  Seat: ${ENTERPRISECORP_COMPANY_DETAILS.registeredSeat}`,
        MARGIN_X,
        85,
        "F2",
        6.3,
        0.25,
        0.30,
        0.38
      );
      drawText(
        `Offshore Treasury: ${ENTERPRISECORP_COMPANY_DETAILS.offshoreTreasury}  •  Orbital Registered Agent: ${ENTERPRISECORP_COMPANY_DETAILS.orbitalAgent}`,
        MARGIN_X,
        76.5,
        "F1",
        6.2,
        0.30,
        0.35,
        0.43
      );

      // Explicit High-Contrast Satire & Non-Invoice Footer Box (y = 22..71)
      rectFillStroke(MARGIN_X, 22, CONTENT_W, 49, 1.1, 1.0, 0.95, 0.95, 0.78, 0.12, 0.12);
      drawText(
        "EXPLICIT SATIRE DISCLAIMER: THIS DOCUMENT IS PURE SATIRE AND NO ACTUAL INVOICE (€0.00 OWED)",
        MARGIN_X + 8,
        59,
        "F2",
        7.5,
        0.68,
        0.08,
        0.08
      );
      drawTextRight(`Page ${pageIdx + 1} of ${totalPages}`, RIGHT_X - 8, 59, "F2", 7.2, 0.45, 0.12, 0.12);

      drawText(
        "This PDF was generated by the satirical Enterprise Arithmetic Framework (EAF) comedy project (enterprisecorp.org).",
        MARGIN_X + 8,
        47.5,
        "F1",
        6.8,
        0.22,
        0.10,
        0.10
      );
      drawText(
        "Every company entity, salt-mine/orbital address, subscription tier, fee, IBAN, and legal clause above is 100% fictional parody.",
        MARGIN_X + 8,
        38.0,
        "F1",
        6.8,
        0.22,
        0.10,
        0.10
      );
      drawText(
        "NO real invoice, financial obligation, tax claim, SEPA direct debit, or contract is created. Please enjoy free CPU 1 + 1 in peace!",
        MARGIN_X + 8,
        28.5,
        "F2",
        6.8,
        0.22,
        0.10,
        0.10
      );
    });

    // ========================================================================
    // Assemble Valid PDF 1.4 Object Graph & Exact Cross-Reference Table
    // ========================================================================
    // Object IDs:
    // 1: Catalog
    // 2: Pages
    // 3: Font F1 (Helvetica)
    // 4: Font F2 (Helvetica-Bold)
    // 5: Font F3 (Courier)
    // 6: Font F4 (Courier-Bold)
    // 7 + 2*i: Page i
    // 8 + 2*i: Content Stream i
    // Last: Info dictionary
    const objects = [];
    function setObj(id, body) {
      objects[id] = body;
    }

    setObj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    setObj(3, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    setObj(4, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    setObj(5, "<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>");
    setObj(6, "<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>");
    setObj(7, "<< /Type /ExtGState /BM /Multiply >>");

    const kidsRefs = [];
    const watermarkCmds = buildWatermarkOps();
    pages.forEach((pageLayer, idx) => {
      const pageObjId = 8 + idx * 2;
      const streamObjId = 9 + idx * 2;
      kidsRefs.push(`${pageObjId} 0 R`);

      const combinedOps = [...pageLayer.bgOps, ...watermarkCmds, ...pageLayer.fgOps];
      const streamData = combinedOps.join("\n") + "\n";
      setObj(
        streamObjId,
        `<< /Length ${streamData.length} >>\nstream\n${streamData}endstream`
      );
      setObj(
        pageObjId,
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${fmtNum(PAGE_W)} ${fmtNum(PAGE_H)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> /ExtGState << /GSwm 7 0 R >> >> /Contents ${streamObjId} 0 R >>`
      );
    });

    setObj(2, `<< /Type /Pages /Kids [${kidsRefs.join(" ")}] /Count ${pages.length} >>`);

    const infoObjId = 8 + pages.length * 2;
    const pdfTitle = pdfEscapeWinAnsi(
      `[SATIRE / NOT A REAL INVOICE] ${invoiceData.invoiceNumber || "EAF-INVOICE"} - EnterpriseCorp Parody`
    );
    setObj(
      infoObjId,
      `<< /Title (${pdfTitle}) /Author (EnterpriseCorp Satire Project - enterprisecorp.org) /Subject (100% Fictional Satirical Comedy Invoice - No Real Money Owed) /Creator (Enterprise Arithmetic Framework Parody FinOps Engine) >>`
    );

    let pdfAscii = "%PDF-1.4\n";
    const offsets = [0];
    for (let id = 1; id <= infoObjId; id += 1) {
      offsets[id] = pdfAscii.length;
      pdfAscii += `${id} 0 obj\n${objects[id]}\nendobj\n`;
    }

    const xrefOffset = pdfAscii.length;
    pdfAscii += `xref\n0 ${infoObjId + 1}\n`;
    pdfAscii += "0000000000 65535 f \n";
    for (let id = 1; id <= infoObjId; id += 1) {
      pdfAscii += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
    }

    pdfAscii += `trailer\n<< /Size ${infoObjId + 1} /Root 1 0 R /Info ${infoObjId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

    return new TextEncoder().encode(pdfAscii);
  }

  function downloadEnterpriseSatiricalInvoicePdf(invoiceData) {
    const bytes = buildEnterpriseSatiricalInvoicePdfBytes(invoiceData);
    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const safeInv = String(invoiceData.invoiceNumber || "EAF-SATIRE-INVOICE").replace(/[^A-Za-z0-9_-]/g, "-");
    const link = document.createElement("a");
    link.href = url;
    link.download = `EnterpriseCorp-SATIRE-INVOICE-${safeInv}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 15000);
    return bytes.byteLength;
  }

  const exportedApi = {
    ENTERPRISECORP_COMPANY_DETAILS,
    buildEnterpriseSatiricalInvoicePdfBytes,
    downloadEnterpriseSatiricalInvoicePdf,
  };

  if (typeof window !== "undefined") {
    window.EAF_INVOICE_PDF = exportedApi;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = exportedApi;
  }
})();
