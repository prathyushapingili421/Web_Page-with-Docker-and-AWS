"use strict";

//  Arrow function: validate content length (> 25).
//     If invalid, alert: "Blog content should be more than 25 characters".
const validateContentLength = (content) => {
  if (content.length <= 25) {
    alert("Blog content should be more than 25 characters");
    return false;
  }
  return true;
};

// Arrow function: validate terms checkbox is checked.
//     If invalid, alert: "You must agree to the terms and conditions".
const validateTermsChecked = (checked) => {
  if (!checked) {
    alert("You must agree to the terms and conditions");
    return false;
  }
  return true;
};

// Closure to track successful submission count.
const submissionCounter = (() => {
  let count = 0;
  return () => ++count;
})();

(function(){
  const form = document.getElementById('blogForm');
  const previewSection = document.getElementById('preview');
  const pTitle = document.getElementById('pTitle');
  const pMeta = document.getElementById('pMeta');
  const pContent = document.getElementById('pContent');
  const pCategory = document.getElementById('pCategory');
  const postList = document.getElementById('postList'); // optional list if present

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Built-in HTML5 validation first
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Gather values
    const title = document.getElementById('blogTitle').value.trim();
    const authorName = document.getElementById('authorName').value.trim();
    const authorEmail = document.getElementById('authorEmail').value.trim();
    const content = document.getElementById('blogContent').value.trim();
    const category = document.getElementById('category').value;
    const termsChecked = document.getElementById('agree').checked;

    //  Validate content length with arrow function
    if (!validateContentLength(content)) return;

    //  Validate terms checkbox with arrow function
    if (!validateTermsChecked(termsChecked)) return;

    // If we are here, submission is considered "successful" for this HW.

    // Convert the form data to JSON string and log it.
    const raw = { title, authorName, authorEmail, content, category };
    const jsonString = JSON.stringify(raw);
    console.log("[2] JSON string:", jsonString);

    //  Parse JSON back and use object destructuring to extract title & email, then log
    const parsed = JSON.parse(jsonString);
    const { title: parsedTitle, authorEmail: email } = parsed; // alias to 'email'
    console.log("[3] Destructured -> title:", parsedTitle, ", email:", email);

    //  Use spread operator to add submissionDate and log the updated object
    const enriched = { ...parsed, submissionDate: new Date().toISOString() };
    console.log("[4] Enriched object with submissionDate:", enriched);

    //  Use the closure to count successful submits and log it
    const count = submissionCounter();
    console.log(`[5] Successful submissions so far: ${count}`);

    // Show a simple on-page preview (optional convenience)
    if (previewSection && pTitle && pMeta && pContent && pCategory) {
      pTitle.textContent = title;
      pMeta.textContent = `by ${authorName} • ${authorEmail}`;
      pContent.textContent = content;
      pCategory.textContent = category;
      previewSection.hidden = false;
    }

    // Optionally add to a list if <ul id="postList"> exists
    if (postList) {
      const li = document.createElement('li');
      li.textContent = `#${count} — ${title} (${category}) by ${authorName} <${authorEmail}> — submitted at ${enriched.submissionDate}`;
      postList.appendChild(li);
    }

    alert('Blog submitted (demo). Check the Console for JSON logs and counters.');

    // Reset the form and focus title
    form.reset();
    document.getElementById('blogTitle').focus();
  });
})();