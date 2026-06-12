import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { exercises } from "../constants.js";

/**
 * Formats a date string to a readable format (e.g. "Jun 15, 2026")
 */
const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch (e) {
    return dateStr;
  }
};

/**
 * Helper to resolve exercise details by exerciseId, including description
 */
const getExerciseDetails = (exerciseId) => {
  const ex = exercises.find((e) => e.id === Number(exerciseId));
  return ex || { name: `Exercise #${exerciseId}`, targetBodyPart: "N/A", equipment: "N/A", description: "" };
};

/**
 * Generates and downloads a beautifully styled training plan PDF
 */
export const generateTrainingPlanPDF = async (planDetails) => {
  const { planName, clientName, notes, trainings: selectedTrainings } = planDetails;

  // Create temporary container
  const tempContainer = document.createElement("div");
  tempContainer.style.position = "absolute";
  tempContainer.style.left = "-9999px";
  tempContainer.style.top = "-9999px";
  tempContainer.style.width = "794px"; // A4 Width at 96 DPI
  document.body.appendChild(tempContainer);

  // Helper to compile CSS styles with standard print margins
  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&display=swap');
    
    .pdf-page {
      width: 794px;
      height: 1200px; /* Force exact height of A4 at 96 DPI */
      padding: 0 30px 20px 30px; /* 0px top padding to eliminate top margin */
      background: #ffffff;
      color: #2D3748;
      font-family: 'Public Sans', -apple-system, sans-serif;
      box-sizing: border-box;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }
    
    .pdf-cover-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 40px 0;
    }
    
    .pdf-brand {
      color: #438FA7;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -1px;
      margin-bottom: 30px;
    }
    
    .pdf-title-badge {
      display: inline-block;
      background: #D6E4EC;
      color: #215B81;
      font-size: 13px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 20px;
      text-transform: uppercase;
      margin-bottom: 20px;
      align-self: flex-start;
    }
    
    .pdf-main-title {
      font-size: 44px;
      font-weight: 800;
      line-height: 1.1;
      color: #0F4068;
      margin: 0 0 30px 0;
      letter-spacing: -1.5px;
    }
    
    .pdf-meta-box {
      border-left: 4px solid #438FA7;
      padding-left: 20px;
      margin-bottom: 40px;
    }
    
    .pdf-meta-item {
      margin-bottom: 12px;
    }
    
    .pdf-meta-label {
      font-size: 11px;
      color: #718096;
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    
    .pdf-meta-value {
      font-size: 18px;
      font-weight: 700;
      color: #2D3748;
    }
    
    .pdf-notes-section {
      background: #F7FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 24px;
      margin-top: 25px;
      height: auto;
    }
    
    .pdf-notes-title {
      font-size: 13px;
      font-weight: 700;
      color: #215B81;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    
    .pdf-notes-content {
      font-size: 13px;
      line-height: 1.6;
      color: #4A5568;
      white-space: pre-wrap;
      word-break: break-word;
    }
    
    .pdf-content-body {
      width: 100%;
    }
    
    .pdf-section-title {
      font-size: 24px;
      font-weight: 800;
      color: #0F4068;
      margin-top: 0; /* Eliminate margin above training plan */
      margin-bottom: 6px;
      letter-spacing: -0.5px;
    }
    
    .pdf-section-desc {
      font-size: 13px;
      color: #718096;
      margin-bottom: 20px;
      line-height: 1.4;
    }
    
    .pdf-training-meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 15px;
      margin-bottom: 20px;
      border-bottom: 1px solid #E2E8F0;
      padding-bottom: 15px;
    }
    
    .pdf-grid-item {
      display: flex;
      flex-direction: column;
    }
    
    .pdf-grid-label {
      font-size: 10px;
      color: #718096;
      text-transform: uppercase;
      font-weight: 600;
      margin-bottom: 4px;
    }
    
    .pdf-grid-value {
      font-size: 13px;
      font-weight: 700;
      color: #2D3748;
    }
    
    .pdf-phase-container {
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 18px;
      margin-bottom: 20px;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0,0,0,0.01);
    }
    
    .pdf-phase-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px dashed #E2E8F0;
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    
    .pdf-phase-title {
      font-size: 15px;
      font-weight: 700;
      color: #215B81;
    }
    
    .pdf-phase-meta {
      font-size: 11px;
      color: #718096;
      font-weight: 500;
    }
    
    .pdf-exercise-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
    }
    
    .pdf-th {
      font-size: 10px;
      text-transform: uppercase;
      color: #718096;
      font-weight: 700;
      text-align: left;
      padding: 8px 10px;
      border-bottom: 2px solid #E2E8F0;
      background: #F7FAFC;
    }
    
    .pdf-td {
      font-size: 12px;
      padding: 10px 10px;
      border-bottom: 1px solid #E2E8F0;
      vertical-align: top;
    }
    
    .pdf-exercise-name {
      font-weight: 700;
      color: #2D3748;
    }
    
    .pdf-exercise-sub {
      font-size: 10px;
      color: #718096;
      margin-top: 2px;
    }
    
    .pdf-sets-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 3px;
      width: 100%;
    }
    
    .pdf-set-item {
      font-size: 11px;
      color: #4A5568;
      border-bottom: 1px dashed #E2E8F0;
      padding-bottom: 3px;
      margin-bottom: 1px;
      text-align: right;
    }
    
    .pdf-set-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
      margin-bottom: 0;
    }
    
    .pdf-set-item strong {
      color: #215B81;
      font-weight: 600;
    }
    
    .pdf-badge-day {
      display: inline-block;
      background: #438FA7;
      color: #ffffff;
      font-size: 9.5px;
      font-weight: 600;
      padding: 2px 6px;
      border-radius: 4px;
      margin-right: 4px;
      margin-bottom: 4px;
    }
  `;

  // Build PAGE 1: Cover Page
  const coverPage = document.createElement("div");
  coverPage.className = "pdf-page";
  coverPage.innerHTML = `
    <style>${styles}</style>
    <div class="pdf-brand" style="margin-top: 30px;">WISIFY</div>
    <div class="pdf-cover-body" style="padding: 20px 0;">
      <span class="pdf-title-badge">Custom Training Program</span>
      <h1 class="pdf-main-title">${planName}</h1>
      
      <div class="pdf-meta-box">
        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Prepared For</div>
          <div class="pdf-meta-value">${clientName}</div>
        </div>
        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Date Generated</div>
          <div class="pdf-meta-value">${formatDate(new Date())}</div>
        </div>
      </div>
      
      <div class="pdf-notes-section">
        <div class="pdf-notes-title">Coach Instructions & Notes</div>
        <div class="pdf-notes-content">${notes && notes.trim() ? notes : "Follow the scheduled training days and phase details. Keep track of your loads, rest times, and focus on correct form. Reach out if you have any questions or feedback!"}</div>
      </div>
    </div>
  `;
  tempContainer.appendChild(coverPage);

  // Helper to create a new page element
  const createNewPageElement = () => {
    const page = document.createElement("div");
    page.className = "pdf-page";
    page.innerHTML = `<style>${styles}</style><div class="pdf-content-body"></div>`;
    tempContainer.appendChild(page);
    return page;
  };

  // Helper to compile training header HTML
  const getTrainingHeaderHtml = (training, hasPhases) => {
    return `
      <h2 class="pdf-section-title">${training.name}</h2>
      <div class="pdf-section-desc">${training.description || "No description provided."}</div>
      
      <div class="pdf-training-meta-grid">
        <div class="pdf-grid-item">
          <div class="pdf-grid-label">Start Date</div>
          <div class="pdf-grid-value">${formatDate(training.startDate)}</div>
        </div>
        <div class="pdf-grid-item">
          <div class="pdf-grid-label">Location</div>
          <div class="pdf-grid-value">${training.location || "N/A"}</div>
        </div>
        <div class="pdf-grid-item">
          <div class="pdf-grid-label">Duration</div>
          <div class="pdf-grid-value">${training.duration ? `${training.duration} Weeks` : "N/A"}</div>
        </div>
        <div class="pdf-grid-item">
          <div class="pdf-grid-label">Total Sessions</div>
          <div class="pdf-grid-value">
            ${
              hasPhases
                ? training.phases.reduce((acc, phase) => acc + Number(phase.durationWeeks ?? 0) * Number(phase.weeklyFrequency ?? 0), 0)
                : Number(training.duration ?? 0) * Number(training.selectedDays?.length ?? 0)
            }
          </div>
        </div>
      </div>
      
      ${training.notes && training.notes.trim() ? `
        <div style="background: #F7FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 12px 18px; margin-bottom: 20px;">
          <div style="font-size: 11px; font-weight: 700; color: #215B81; text-transform: uppercase; margin-bottom: 4px;">Training Specific Notes</div>
          <div style="font-size: 12px; line-height: 1.5; color: #4A5568; white-space: pre-wrap; word-break: break-word;">${training.notes}</div>
        </div>
      ` : ""}
    `;
  };

  // Helper to render selected days outside phases
  const getSelectedDaysHtml = (training) => {
    const selectedDays = training.selectedDays || [];
    if (selectedDays.length > 0) {
      return `
        <div style="margin-bottom: 20px;">
          <div class="pdf-grid-label" style="margin-bottom: 6px;">Scheduled Training Days</div>
          <div>
            ${selectedDays.map(day => `<span class="pdf-badge-day">${day}</span>`).join("")}
          </div>
        </div>
      `;
    }
    return "";
  };

  // Helper to compile exercise row HTML
  const getExerciseRowHtml = (e) => {
    const details = getExerciseDetails(e.exerciseId);
    return `
      <tr>
        <td class="pdf-td">
          <div class="pdf-exercise-name">${details.name}</div>
          <div class="pdf-exercise-sub">${details.targetBodyPart} • ${details.equipment}</div>
          ${details.description ? `
            <div style="font-size: 11.5px; color: #4A5568; margin-top: 5px; font-style: italic; line-height: 1.4; white-space: normal; word-break: break-word;">
              ${details.description}
            </div>
          ` : ""}
        </td>
        <td class="pdf-td">
          <ul class="pdf-sets-list">
            ${(e.sets || []).map((set, idx) => {
              const repsStr = `${set.repsMin}-${set.repsMax} reps`;
              const weightStr = set.weight ? `${set.weight}kg` : "";
              const restStr = set.restTime ? `${set.restTime}s` : "";
              const setContent = [repsStr, weightStr, restStr].filter(Boolean).join(" • ");
              return `
                <li class="pdf-set-item">
                  <strong>Set ${idx + 1}:</strong> ${setContent}
                </li>
              `;
            }).join("")}
          </ul>
        </td>
      </tr>
    `;
  };

  // Helper to create phase container block
  const getPhaseBlockHtml = (phase, startWeekCounter, endWeek, exercisesMarkup) => {
    const phaseSelectedDays = phase.selectedDays || [];
    return `
      <div class="pdf-phase-container" style="margin-bottom: 20px;">
        <div class="pdf-phase-header">
          <div class="pdf-phase-title">Week ${startWeekCounter}-${endWeek}: ${phase.name}</div>
          <div class="pdf-phase-meta">
            ${phase.weeklyFrequency || 0} days/week • ${phase.executionTime || 0} min/session
          </div>
        </div>
        
        <div style="font-size: 11px; color: #4A5568; margin-bottom: 10px; line-height: 1.4;">
          <strong>Phase Description:</strong> ${phase.description || "No description."}
        </div>
        
        ${phaseSelectedDays.length > 0 ? `
          <div style="display: flex; align-items: center; flex-wrap: wrap; margin-bottom: 10px;">
            <span class="pdf-grid-label" style="margin-right: 10px; margin-bottom: 0;">Days:</span>
            <div style="display: flex; flex-wrap: wrap; gap: 4px;">
              ${phaseSelectedDays.map(day => `<span class="pdf-badge-day" style="margin: 0;">${day}</span>`).join("")}
            </div>
          </div>
        ` : ""}
        
        <table class="pdf-exercise-table">
          <thead>
            <tr>
              <th class="pdf-th" style="width: 65%;">Exercise</th>
              <th class="pdf-th" style="width: 35%; text-align: right;">
                <div style="display: flex; justify-content: flex-end; width: 100%;">Sets Configuration</div>
              </th>
            </tr>
          </thead>
          <tbody>
            ${exercisesMarkup}
          </tbody>
        </table>
      </div>
    `;
  };

  // Helper to create standard exercises block
  const getStandardExercisesBlockHtml = (exercisesListMarkup) => {
    return `
      <div class="pdf-phase-container" style="border: none; padding: 0; box-shadow: none; margin-bottom: 0;">
        <div class="pdf-phase-title" style="margin-bottom: 10px; border-bottom: 1px solid #E2E8F0; padding-bottom: 5px;">Exercises</div>
        <table class="pdf-exercise-table">
          <thead>
            <tr>
              <th class="pdf-th" style="width: 65%;">Exercise</th>
              <th class="pdf-th" style="width: 35%; text-align: right;">
                <div style="display: flex; justify-content: flex-end; width: 100%;">Sets Configuration</div>
              </th>
            </tr>
          </thead>
          <tbody>
            ${exercisesListMarkup}
          </tbody>
        </table>
      </div>
    `;
  };

  // Helper to chunk phases if they contain too many exercises
  const createPhaseBlocks = (phase, startWeekCounter, endWeek) => {
    const exercises = phase.exercises || [];
    const maxExercisesPerBlock = 4; // Safe to fit in a page
    
    if (exercises.length <= maxExercisesPerBlock) {
      const rowsHtml = exercises.map(e => getExerciseRowHtml(e)).join("");
      return [{
        html: getPhaseBlockHtml(phase, startWeekCounter, endWeek, rowsHtml),
        title: `Week ${startWeekCounter}-${endWeek}: ${phase.name}`
      }];
    } else {
      const blocks = [];
      for (let i = 0; i < exercises.length; i += maxExercisesPerBlock) {
        const chunk = exercises.slice(i, i + maxExercisesPerBlock);
        const rowsHtml = chunk.map(e => getExerciseRowHtml(e)).join("");
        const isFirst = (i === 0);
        const titleText = isFirst 
          ? `Week ${startWeekCounter}-${endWeek}: ${phase.name}`
          : `Week ${startWeekCounter}-${endWeek}: ${phase.name} (Continued)`;
          
        const phaseChunkHtml = `
          <div class="pdf-phase-container" style="margin-bottom: 20px;">
            <div class="pdf-phase-header">
              <div class="pdf-phase-title">${titleText}</div>
              ${isFirst ? `
                <div class="pdf-phase-meta">
                  ${phase.weeklyFrequency || 0} days/week • ${phase.executionTime || 0} min/session
                </div>
              ` : ""}
            </div>
            
            ${isFirst ? `
              <div style="font-size: 11px; color: #4A5568; margin-bottom: 10px; line-height: 1.4;">
                <strong>Phase Description:</strong> ${phase.description || "No description."}
              </div>
              
              ${(phase.selectedDays || []).length > 0 ? `
                <div style="display: flex; align-items: center; flex-wrap: wrap; margin-bottom: 10px;">
                  <span class="pdf-grid-label" style="margin-right: 10px; margin-bottom: 0;">Days:</span>
                  <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                    ${phase.selectedDays.map(day => `<span class="pdf-badge-day" style="margin: 0;">${day}</span>`).join("")}
                  </div>
                </div>
              ` : ""}
            ` : ""}
            
            <table class="pdf-exercise-table">
              <thead>
                <tr>
                  <th class="pdf-th" style="width: 65%;">Exercise</th>
                  <th class="pdf-th" style="width: 35%; text-align: right;">
                    <div style="display: flex; justify-content: flex-end; width: 100%;">Sets Configuration</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        `;
        blocks.push({
          html: phaseChunkHtml,
          title: titleText
        });
      }
      return blocks;
    }
  };

  // Helper to chunk standard exercises list
  const createStandardExerciseBlocks = (training) => {
    const exercises = training.exercises || [];
    const maxExercisesPerBlock = 4; // Safe to fit in a page
    
    if (exercises.length <= maxExercisesPerBlock) {
      const rowsHtml = exercises.map(e => getExerciseRowHtml(e)).join("");
      return [{
        html: getStandardExercisesBlockHtml(rowsHtml),
        title: "Exercises"
      }];
    } else {
      const blocks = [];
      for (let i = 0; i < exercises.length; i += maxExercisesPerBlock) {
        const chunk = exercises.slice(i, i + maxExercisesPerBlock);
        const rowsHtml = chunk.map(e => getExerciseRowHtml(e)).join("");
        const isFirst = (i === 0);
        const titleText = isFirst ? "Exercises" : "Exercises (Continued)";
        
        const chunkHtml = `
          <div class="pdf-phase-container" style="border: none; padding: 0; box-shadow: none; margin-bottom: 0;">
            <div class="pdf-phase-title" style="margin-bottom: 10px; border-bottom: 1px solid #E2E8F0; padding-bottom: 5px;">${titleText}</div>
            <table class="pdf-exercise-table">
              <thead>
                <tr>
                  <th class="pdf-th" style="width: 65%;">Exercise</th>
                  <th class="pdf-th" style="width: 35%; text-align: right;">
                    <div style="display: flex; justify-content: flex-end; width: 100%;">Sets Configuration</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        `;
        blocks.push({
          html: chunkHtml,
          title: titleText
        });
      }
      return blocks;
    }
  };

  // Build subsequent pages dynamically
  selectedTrainings.forEach((training) => {
    let currentPage = createNewPageElement();
    let currentBody = currentPage.querySelector(".pdf-content-body");
    
    const hasPhases = training.phases && training.phases.length > 0;
    let headerHtml = getTrainingHeaderHtml(training, hasPhases);
    if (!hasPhases) {
      headerHtml += getSelectedDaysHtml(training);
    }
    
    currentBody.innerHTML = headerHtml;
    
    let blocks = [];
    if (hasPhases) {
      let startWeekCounter = 1;
      training.phases.forEach((phase) => {
        const endWeek = startWeekCounter + (phase.durationWeeks ? Number(phase.durationWeeks) - 1 : 0);
        const phaseBlocks = createPhaseBlocks(phase, startWeekCounter, endWeek);
        blocks.push(...phaseBlocks);
        startWeekCounter = endWeek + 1;
      });
    } else {
      const exerciseBlocks = createStandardExerciseBlocks(training);
      blocks.push(...exerciseBlocks);
    }
    
    blocks.forEach((block) => {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = block.html;
      
      currentBody.appendChild(tempDiv);
      
      // Measure total content height
      const currentHeight = currentBody.offsetHeight;
      
      // If height exceeds safe limit (1080px), start a new page
      if (currentHeight > 1080) {
        currentBody.removeChild(tempDiv);
        
        currentPage = createNewPageElement();
        currentBody = currentPage.querySelector(".pdf-content-body");
        
        const continuationHeader = `
          <div style="border-bottom: 2px solid #E2E8F0; padding-bottom: 5px; margin-bottom: 15px;">
            <span style="font-size: 10px; font-weight: 700; color: #718096; text-transform: uppercase; letter-spacing: 0.5px;">Training Program (Continued)</span>
            <h3 style="font-size: 16px; font-weight: 800; color: #0F4068; margin: 2px 0 0 0;">${training.name}</h3>
          </div>
        `;
        currentBody.innerHTML = continuationHeader;
        currentBody.appendChild(tempDiv);
      }
    });
  });

  // Convert pages with html2canvas & jsPDF page-by-page (no vertical slicing logic needed)
  try {
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pages = tempContainer.children;
    let isFirstPage = true;

    for (let i = 0; i < pages.length; i++) {
      const pageElement = pages[i];
      
      const canvas = await html2canvas(pageElement, {
        scale: 2, // high-res scaling
        useCORS: true,
        logging: false,
      });

      if (!isFirstPage) {
        pdf.addPage();
      }
      isFirstPage = false;

      const pageImgData = canvas.toDataURL("image/jpeg", 1.0);
      
      // Render at x=20, y=20 (leaving exactly 20mm margins on all sides)
      pdf.addImage(pageImgData, "JPEG", 20, 20, 170, 257);
    }

    // Dynamic headers and footers decoration
    const totalPdfPages = pdf.getNumberOfPages();
    for (let j = 1; j <= totalPdfPages; j++) {
      pdf.setPage(j);
      
      // Draw Header only on pages after cover page (j > 1)
      if (j > 1) {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(8);
        pdf.setTextColor(160, 174, 192); // light grey
        pdf.text("WISIFY — CUSTOM TRAINING PROGRAM", 20, 10);
        pdf.setDrawColor(226, 232, 240); // divider line
        pdf.setLineWidth(0.2);
        pdf.line(20, 13, 190, 13);
      }
      
      // Draw Footer on all pages (including cover page)
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(160, 174, 192);
      
      // Left footer
      pdf.text("Wisify Client Portal", 20, 289);
      
      // Right footer (Page X of Y)
      const pageText = `Page ${j} of ${totalPdfPages}`;
      pdf.text(pageText, 190, 289, { align: "right" });
      
      // Divider line above footer (guarantees bottom margin)
      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(0.2);
      pdf.line(20, 284, 190, 284);
    }

    // Save/download the generated PDF
    const filename = `${clientName.replace(/\s+/g, "_")}_Training_Plan.pdf`;
    pdf.save(filename);
  } catch (error) {
    console.error("PDF Generation error: ", error);
    throw error;
  } finally {
    // Clean up temporary DOM container
    document.body.removeChild(tempContainer);
  }
};
