// Các chức năng cần làm
// 1. Hiện thị danh sách
// 2. Thêm công việc
// 3. Sửa tên công việc
// 4. Xóa công việc
// 5. Đánh giấu hoàn thành công việc
// 6. Thống kê số lượng công việc hoàn thành

const mockData = [
  {
    id: 1,
    name: "Quét nhà",
    status: false,
  },
  {
    id: 2,
    name: "Giặt quần áo",
    status: true,
  },
];

// localStorage.setItem("jobs", JSON.stringify(mockData));

const jobListElement = document.querySelector("#job-list");
const inputElement = document.querySelector("#input");
const buttonElement = document.querySelector("#button");
const footerElement = document.querySelector("#footer");

// Lấy danh sách công việc từ local
const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Hàm tính toán số lượng công việc đã hoàn thành
const caculatorJobCompleted = () => {
  // Lọc ra các công việc đã hoàn thành
  const countJobCompleted = jobs.filte((job) => job.status);

  // Trả về số lượng công việc đã hoàn thành
  return countJobCompleted.length;
};

// Hàm render footer
const renderFooter = () => {
  if (jobs.length === 0) {
    footerElement.style.diplay = "none";
  } else if (caculatorJobCompleted() < jobs.length) {
    footerElement.textContent = `Đã hoàn thành ${caculatorJobCompleted()} / ${jobs.length} công việc`;
  }
};

// Hàm hiển thị danh sách công việc
const renderData = () => {
  if (jobs.length > 0) {
    let jobHtml = "";
    jobs.forEach((job, index) => {
      jobHtml += `
    <li>
        <input ${job.status ? "checked" : ""} type="checkbox" />
        ${job.status ? `<s>${job.name}</s>` : `<span>${job.name}</span>`}
        
        <button>Sửa</button>
        <button onclick="handleDelete(${index})">Xóa</button>
    </li>
    `;
    });

    // Gắn chuỗi HTML vào giao diện
    jobListElement.innerHTML = jobHtml;
  } else {
    // Hiển thị thông tin "Chưa có công việc nào"
    jobListElement.innerHTML = "Chưa có công việc nào";
  }

  // Tính toán số lượng công việc hoàn thành
  renderFooter();
};

// Hàm thêm mới công việc
buttonElement.addEventListener("click", () => {
  // 1. Lấy dữ liệu từ input
  // 2. Validate dữ liệu
  if (!inputElement.value) {
    alert("Tên công việc không được để trống");
    return;
  }
  // 3. Tạo đối tượng công việc mới
  const newJob = {
    id: jobs.length + 1,
    name: inputElement.value,
    status: false,
  };

  // 4. Thêm dữ liệu vào trong mảng
  jobs.unshift(newJob);

  // 5. Đẩy mảng mới lên local
  localStorage.setItem("jobs", JSON.stringify(jobs));

  // 6. Render lại giao diện mới nhất
  renderData();

  // 7. Reset dữ liệu trong input
  inputElement.value = "";
});

// Hàm xóa công việc
const handleDelete = (index) => {
  // Hiện thị modal xác nhận xóa
  const isConfirm = confirm("Bạn có muốn xóa công việc này không?");

  if (isConfirm) {
    // Lọc phần tử cần xóa
    jobs.splice(index, 1);

    // Lưu lại dữ liệu lên local
    localStorage.setItem("jobs", JSON.stringify(jobs));

    // Render lại dữ liệu
    renderData();
  }
};

renderData();
