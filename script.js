// BMI Calculator — Black & Pink Theme
// Formula: BMI = weight(kg) / (height(m) ^ 2)

/**
 * Categorize BMI using WHO adult standards.
 * @param {number} bmi
 * @returns {{label: string, key: string, advice: string}}
 */
function categorizeBMI(bmi){
  if (bmi < 18.5) return {
    label: "ผอม (น้ำหนักน้อย)",
    key: "under",
    advice: "เพิ่มพลังงานอย่างเหมาะสม ออกกำลังเสริมสร้างกล้ามเนื้อ และติดตามสุขภาพกับผู้เชี่ยวชาญหากจำเป็น"
  };
  if (bmi < 25) return {
    label: "น้ำหนักปกติ",
    key: "normal",
    advice: "ยอดเยี่ยม! รักษาพฤติกรรมการกินและการออกกำลังกายต่อเนื่อง"
  };
  if (bmi < 30) return {
    label: "น้ำหนักเกิน",
    key: "over",
    advice: "โฟกัสสมดุลพลังงาน เพิ่มกิจกรรมทางกาย และปรับนิสัยการกินทีละน้อย"
  };
  return {
    label: "โรคอ้วน",
    key: "obese",
    advice: "ปรึกษาผู้เชี่ยวชาญเพื่อแนวทางที่เหมาะสม เพิ่มกิจกรรมอย่างค่อยเป็นค่อยไป และวางแผนโภชนาการ"
  };
}

/**
 * Format number to fixed decimals, trimming trailing zeros
 */
function formatNumber(n, decimals = 2){
  return parseFloat(n.toFixed(decimals)).toString();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bmiForm");
  const resultEl = document.getElementById("result");
  const clearBtn = document.getElementById("clearBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const weight = parseFloat(document.getElementById("weight").value);
    const heightCm = parseFloat(document.getElementById("height").value);

    // Basic validation
    if (!isFinite(weight) || !isFinite(heightCm) || weight <= 0 || heightCm <= 0){
      showResult({ error: "กรุณากรอกค่าน้ำหนักและส่วนสูงให้ถูกต้อง" });
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);

    if (!isFinite(bmi)){
      showResult({ error: "ข้อมูลไม่ถูกต้อง ลองใหม่อีกครั้ง" });
      return;
    }

    const cat = categorizeBMI(bmi);
    showResult({ bmi, category: cat.label, key: cat.key, advice: cat.advice });
  });

  clearBtn.addEventListener("click", () => {
    resultEl.classList.add("hidden");
    resultEl.innerHTML = "";
  });

  // Press Enter on inputs to submit
  ["weight", "height"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter"){
        form.requestSubmit();
      }
    });
  });

  function showResult({ error, bmi, category, key, advice }){
    resultEl.classList.remove("hidden");
    if (error){
      resultEl.innerHTML = `<p class="meaning" style="color:#ff5c7a;font-weight:800;">⚠️ ${error}</p>`;
      return;
    }
    const bmiStr = formatNumber(bmi, 2);
    resultEl.innerHTML = `
      <div class="value">BMI ของคุณ = <span style="color: var(--accent)">${bmiStr}</span></div>
      <div class="meaning">สรุปผล: <span class="badge ${key}">${category}</span></div>
      <p class="note">${advice}</p>
    `;
    // Smooth focus to result for accessibility
    resultEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});
