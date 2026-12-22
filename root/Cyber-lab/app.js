diff --git a/root/cyber-lab/app.js b/root/cyber-lab/app.js
index 0000000..0000000 100644
--- a/root/cyber-lab/app.js
+++ b/root/cyber-lab/app.js
@@ -1,13 +1,13 @@
 const quizOptions = document.querySelectorAll(".quiz-option");
 const feedback = document.querySelector(".quiz-feedback");
 
 quizOptions.forEach((option) => {
   option.addEventListener("click", () => {
     const isRight = option.dataset.answer === "right";
     feedback.textContent = isRight
       ? "Correct. Stop testing, avoid accessing or sharing data, and use the owner’s published reporting channel."
       : "Not safely authorized. Without permission, further testing or public disclosure can expose people and systems to harm.";
     feedback.classList.toggle("feedback-correct", isRight);
   });
 });
