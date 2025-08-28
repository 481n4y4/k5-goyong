// Mobile menu toggle
      const menuBtn = document.getElementById("menuBtn");
      const mobileMenu = document.getElementById("mobileMenu");
      if (menuBtn)
        menuBtn.addEventListener("click", () =>
          mobileMenu.classList.toggle("hidden")
        );

      // Print
      const printBtn = document.getElementById("printBtn");
      if (printBtn) printBtn.addEventListener("click", () => window.print());

      // Kuis logic
      const answerKey = {
        q1: "bekerja_bersama",
        q2: "bersih_selokan",
        q3: "prasangka",
        q4: "ngayah",
      };
      const submitQuiz = document.getElementById("submitQuiz");
      const quizResult = document.getElementById("quizResult");

      function gradeQuiz() {
        let score = 0,
          total = Object.keys(answerKey).length;
        for (const k of Object.keys(answerKey)) {
          const val = new FormData(document.getElementById("quizForm")).get(k);
          if (val === answerKey[k]) score++;
        }
        quizResult.textContent = `Skor: ${score}/${total} ${
          score === total ? "• Hebat! ✅" : ""
        }`;
      }
      if (submitQuiz) submitQuiz.addEventListener("click", gradeQuiz);