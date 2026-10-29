const formatContent = (com, value = null) => {
  if (value) {
    document.execCommand(com, false, value);
  } else {
    document.execCommand(com);
  }
};

const handleAddUrl = () => {
  let url = prompt("Enter the URL");
  formatContent("createLink", url);
};

const contentBox = Array.from(document.getElementsByClassName("contentBox"))[0];

contentBox.addEventListener("mouseenter", () => {
  let anchors = Array.from(contentBox.querySelectorAll("a"));

  anchors.forEach((anchor) => {
    anchor.addEventListener("mouseenter", () => {
      anchor.setAttribute("target", "_blank");
      contentBox.setAttribute("contentEditable", "false");
    });

    anchor.addEventListener("mouseleave", () => {
      contentBox.setAttribute("contentEditable", "true");
    });
  });
});

const fileName = document.getElementById("fileName");

const HandleFile = (value) => {
  if (value === "newFile") {
    contentBox.innerHTML = "";
    fileName.value = "File Name";
  } else if (value === "pdf") {
    html2pdf(contentBox).save(fileName.value);
  } else if (value === "text") {
    const extractedText = contentBox.innerHTML;
    const blob = new Blob([extractedText], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = fileName.value + ".txt";
    a.click();
  }
};

let active = false;
let toggleCode = document.getElementById("toggleCode");
toggleCode.addEventListener("click", () => {
  active = !active;
  toggleCode.dataset.active = active;
  if (active) {
    contentBox.textContent = contentBox.innerHTML;
    contentBox.setAttribute("contentEditable", "false");
  } else {
    contentBox.innerHTML = contentBox.textContent;
    contentBox.setAttribute("contentEditable", "true");
  }
});
