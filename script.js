const display = document.getElementById("image");
const dishNumber = document.getElementById("dish-number");
const dishRegion = document.getElementById("dish-region");
const dishTitle = document.getElementById("dish-title");
const dishDescription = document.getElementById("dish-description");
const previewImages = document.querySelectorAll(".preview");

const defaultContent = {
  text: "Hover over an image below to display here.",
  number: "01 — 06",
  region: "BẮC · TRUNG · NAM",
  title: "Chọn một món ăn",
  description:
    "Mỗi món ăn Việt là sự cân bằng tinh tế giữa hương, sắc, vị và cách người Việt sẻ chia một bữa cơm.",
};

/**
 * Hiển thị ảnh và thông tin của món ăn đang được trỏ tới.
 * @param {HTMLImageElement} previewPic ảnh thu nhỏ được chọn
 */
function upDate(previewPic) {
  // Yêu cầu chính của bài: lấy alt và src từ ảnh được hover.
  display.textContent = previewPic.alt;
  display.style.backgroundImage = `url("${previewPic.src}")`;

  display.classList.remove("is-changing");
  void display.offsetWidth;
  display.classList.add("has-image", "is-changing");

  dishNumber.textContent = `${previewPic.dataset.index} — 06`;
  dishRegion.textContent = previewPic.dataset.region;
  dishTitle.textContent = previewPic.dataset.title;
  dishDescription.textContent = previewPic.dataset.description;

  previewImages.forEach((image) => image.removeAttribute("aria-current"));
  previewPic.setAttribute("aria-current", "true");
}

/**
 * Đưa vùng hiển thị về trạng thái ban đầu khi chuột rời khỏi ảnh.
 */
function unDo() {
  // Yêu cầu chính của bài: xóa background-image và khôi phục câu gốc.
  display.style.backgroundImage = "url('')";
  display.textContent = defaultContent.text;
  display.classList.remove("has-image", "is-changing");

  dishNumber.textContent = defaultContent.number;
  dishRegion.textContent = defaultContent.region;
  dishTitle.textContent = defaultContent.title;
  dishDescription.textContent = defaultContent.description;

  previewImages.forEach((image) => image.removeAttribute("aria-current"));
}
