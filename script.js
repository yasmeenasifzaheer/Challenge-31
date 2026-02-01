function addComment() {
  const name = document.getElementById("username").value;
  const commentText = document.getElementById("commentText").value;
  const commentsSection = document.getElementById("commentsSection");

  if (name === "" || commentText === "") {
    alert("Please fill in both fields");
    return;
  }

  const commentDiv = document.createElement("div");
  commentDiv.classList.add("comment");

  commentDiv.innerHTML = `<strong>${name}</strong><p>${commentText}</p>`;

  commentsSection.appendChild(commentDiv);

  document.getElementById("username").value = "";
  document.getElementById("commentText").value = "";
}
