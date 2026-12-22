document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Bike color switcher
  const swatches = document.querySelectorAll(".swatch");
  const tankStop1 = document.getElementById("tankStop1");
  const tankStop2 = document.getElementById("tankStop2");
  const selectedColorName = document.getElementById("selectedColorName");

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");

      const c1 = swatch.dataset.c1;
      const c2 = swatch.dataset.c2;
      const name = swatch.dataset.name;

      if (tankStop1 && tankStop2) {
        tankStop1.setAttribute("stop-color", c1);
        tankStop2.setAttribute("stop-color", c2);
      }
      if (selectedColorName) {
        selectedColorName.textContent = name;
      }
    });
  });

  // EMI Calculator
  const priceInput = document.getElementById("emiVariantPrice");
  const downPaymentInput = document.getElementById("downPayment");
  const interestRateInput = document.getElementById("interestRate");
  const loanTenureInput = document.getElementById("loanTenure");

  const downPaymentVal = document.getElementById("downPaymentVal");
  const interestRateVal = document.getElementById("interestRateVal");
  const loanTenureVal = document.getElementById("loanTenureVal");

  const emiOutput = document.getElementById("emiOutput");
  const loanAmountOut = document.getElementById("loanAmountOut");
  const totalInterestOut = document.getElementById("totalInterestOut");
  const totalPayableOut = document.getElementById("totalPayableOut");

  const formatINR = (num) => "₹" + Math.round(num).toLocaleString("en-IN");

  function calculateEMI() {
    const price = Math.max(0, Number(priceInput.value) || 0);
    const downPayment = Math.min(price, Number(downPaymentInput.value) || 0);
    const annualRate = Number(interestRateInput.value) || 0;
    const months = Number(loanTenureInput.value) || 12;

    downPaymentVal.textContent = formatINR(downPayment);
    interestRateVal.textContent = `${annualRate}%`;
    loanTenureVal.textContent = `${months} Months`;

    const principal = Math.max(0, price - downPayment);
    const monthlyRate = annualRate / 12 / 100;

    let emi = 0;
    if (principal > 0) {
      if (monthlyRate === 0) {
        emi = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = (principal * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - principal);

    emiOutput.textContent = formatINR(emi);
    loanAmountOut.textContent = formatINR(principal);
    totalInterestOut.textContent = formatINR(totalInterest);
    totalPayableOut.textContent = formatINR(totalPayable);
  }

  [priceInput, downPaymentInput, interestRateInput, loanTenureInput].forEach((el) => {
    if (el) el.addEventListener("input", calculateEMI);
  });

  // Variant selection buttons
  const variantButtons = document.querySelectorAll(".select-variant");
  const buyerVariantSelect = document.getElementById("buyerVariant");

  variantButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const price = btn.dataset.price;
      const variant = btn.dataset.variant;

      if (priceInput && price) {
        priceInput.value = price;
        calculateEMI();
      }
      if (buyerVariantSelect && variant) {
        buyerVariantSelect.value = variant;
      }

      document.getElementById("emi")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  calculateEMI();

  // Booking Form
  const bookingForm = document.getElementById("bookingForm");
  const formStatus = document.getElementById("formStatus");

  if (bookingForm && formStatus) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("buyerName").value.trim();
      const variant = document.getElementById("buyerVariant").value;

      formStatus.textContent = `Thank you, ${name}! Your test ride & offer request for ${variant} has been received. Our dealer will call you shortly.`;
      bookingForm.reset();
    });
  }
});
