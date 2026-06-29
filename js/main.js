let currentRoom = null;
let paymentMethod = "cc";
let authTab = "login";

let usersList = JSON.parse(localStorage.getItem("hotel_users")) || [];
let currentUser =
  JSON.parse(localStorage.getItem("hotel_current_user")) || null;
let bookingsList = JSON.parse(localStorage.getItem("hotel_bookings")) || [];
let commentsList = JSON.parse(localStorage.getItem("hotel_comments")) || [];

const adminAccount = {
  name: "Admin",
  email: "admin@hotel.com",
  password: "admin123",
  role: "admin",
};

function ensureAdminAccount() {
  const hasAdmin = usersList.some((user) => user.email === adminAccount.email);
  if (!hasAdmin) {
    usersList.push(adminAccount);
    localStorage.setItem("hotel_users", JSON.stringify(usersList));
  }
}

ensureAdminAccount();

function normalizeComments() {
  commentsList = commentsList.map((comment, index) => ({
    ...comment,
    id:
      comment.id ||
      `comment-${comment.roomId || "room"}-${index}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,
  }));
  localStorage.setItem("hotel_comments", JSON.stringify(commentsList));
}

normalizeComments();

const defaultReviewAuthors = [
  "Minh Hoàng",
  "Hà Anh",
  "Quỳnh Anh",
  "Tuấn Phong",
  "Lan Chi",
  "Bảo Ngọc",
  "Thảo Vy",
  "Gia Huy",
];

const defaultReviewTemplates = [
  "Phòng {name} rất đẹp, view {view} và dịch vụ chu đáo. Tôi rất hài lòng với kỳ nghỉ này.",
  "Không gian {location} tuyệt vời, sạch sẽ, thoải mái với đầy đủ tiện nghi. Rất đáng đồng tiền.",
  "Giường êm, phòng rộng và ban công đẹp. Nhân viên thân thiện, bữa sáng ngon.",
  "Thiết kế nội thất hiện đại, phù hợp cho cả khách công tác và nghỉ dưỡng. Tôi sẽ quay lại.",
  "Vị trí quá thuận tiện, đi đâu cũng nhanh. Phòng đầy đủ tiện nghi, cảm giác sang trọng.",
];

const getDefaultCommentsForRoom = (roomId) => {
  const room = roomsData.find((r) => r.id === roomId);
  if (!room) return [];

  return defaultReviewTemplates.map((template, index) => {
    const reviewText = template
      .replace("{name}", room.name)
      .replace("{view}", room.view || "đẹp")
      .replace("{location}", room.location);

    return {
      roomId,
      user: defaultReviewAuthors[
        (roomId + index) % defaultReviewAuthors.length
      ],
      rating: 5 - (index % 2),
      text: reviewText,
      date: `2${6 - index}/06/2026`,
    };
  });
};

document.addEventListener("DOMContentLoaded", () => {
  setupDefaultDates();
  drawAuthNav();
  searchRooms();
  updateBookingBadge();
});

// Thiết lập mốc ngày giờ mặc định khi vừa mở web
function setupDefaultDates() {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  document.getElementById("ciInput").value = today.toISOString().split("T")[0];
  document.getElementById("coInput").value = tomorrow
    .toISOString()
    .split("T")[0];
}

// Hàm định dạng Việt Nam Đồng
function formatVND(amount) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
}

function titleCase(text) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// ================= CHỨC NĂNG ĐĂNG KÝ / ĐĂNG NHẬP THÀNH VIÊN =================
function isAdminUser(user = currentUser) {
  return user?.role === "admin" || user?.email === adminAccount.email;
}

function drawAuthNav() {
  const zone = document.getElementById("authNavZone");
  if (currentUser) {
    zone.innerHTML = `
      <span class="text-amber-400">👋 Xin chào, <b>${currentUser.name}</b></span>
      ${
        isAdminUser(currentUser)
          ? `<button onclick="openAdminPanel()" class="bg-violet-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-violet-700 transition-colors">Quản Trị</button>`
          : ""
      }
      <button onclick="handleLogout()" class="bg-rose-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-rose-700 transition-colors">Đăng Xuất</button>
    `;
  } else {
    zone.innerHTML = `
      <button onclick="openAuthModal('login')" class="hover:text-amber-400 transition-colors font-semibold">Đăng Nhập</button>
      <span class="text-slate-600">|</span>
      <button onclick="openAuthModal('register')" class="bg-blue-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors">Đăng Ký</button>
    `;
  }
}

function openAuthModal(tab = "login") {
  document.getElementById("authModal").classList.remove("hidden");
  switchAuthTab(tab);
}

function switchAuthTab(tab) {
  authTab = tab;
  const tLog = document.getElementById("tabLogin");
  const tReg = document.getElementById("tabRegister");
  const fLog = document.getElementById("loginForm");
  const fReg = document.getElementById("registerForm");

  if (tab === "login") {
    tLog.className =
      "flex-1 py-4 text-center font-bold text-sm text-blue-600 border-b-2 border-blue-600";
    tReg.className =
      "flex-1 py-4 text-center font-bold text-sm text-slate-400 hover:bg-slate-50";
    fLog.classList.remove("hidden");
    fReg.classList.add("hidden");
  } else {
    tReg.className =
      "flex-1 py-4 text-center font-bold text-sm text-blue-600 border-b-2 border-blue-600";
    tLog.className =
      "flex-1 py-4 text-center font-bold text-sm text-slate-400 hover:bg-slate-50";
    fReg.classList.remove("hidden");
    fLog.classList.add("hidden");
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("reg1Name").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const err = document.getElementById("regError");

  if (usersList.some((u) => u.email === email)) {
    err.innerText = "⚠️ Địa chỉ email này đã được người khác sử dụng đăng ký!";
    err.classList.remove("hidden");
    return;
  }

  usersList.push({ name, email, password });
  localStorage.setItem("hotel_users", JSON.stringify(usersList));
  alert(
    "Chúc mừng quý khách đã tạo tài khoản thành công! Hãy tiến hành đăng nhập.",
  );
  document.getElementById("registerForm").reset();
  switchAuthTab("login");
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const err = document.getElementById("authError");

  const user = usersList.find(
    (u) => u.email === email && u.password === password,
  );
  if (!user) {
    err.innerText = "⚠️ Sai thông tin tài khoản hoặc mật khẩu không chính xác!";
    err.classList.remove("hidden");
    return;
  }

  currentUser = {
    name: user.name,
    email: user.email,
    role: user.role || "customer",
  };
  localStorage.setItem("hotel_current_user", JSON.stringify(currentUser));
  drawAuthNav();
  closeModal("authModal");
  document.getElementById("loginForm").reset();
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem("hotel_current_user");
  drawAuthNav();
  window.location.reload();
}

// ================= BỘ LỌC TÌM KIẾM PHÒNG =================
function searchRooms() {
  const dst = document.getElementById("dstInput").value;
  const guests = parseInt(document.getElementById("gstInput").value);
  const errorText = document.getElementById("searchError");

  const ciDateTime = new Date(
    `${document.getElementById("ciInput").value}T${document.getElementById("ciTime").value}`,
  );
  const coDateTime = new Date(
    `${document.getElementById("coInput").value}T${document.getElementById("coTime").value}`,
  );

  if (coDateTime <= ciDateTime) {
    errorText.classList.remove("hidden");
    return;
  } else {
    errorText.classList.add("hidden");
  }

  const filtered = roomsData.filter((room) => {
    return (
      room.location === dst &&
      (guests === 4 ? room.guests >= 4 : room.guests >= guests)
    );
  });

  renderRooms(filtered);
  scrollToRooms();
}

function scrollToRooms() {
  const roomContainer = document.getElementById("roomContainer");
  if (!roomContainer) return;

  const offset = 110;
  const top =
    roomContainer.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

function renderRooms(rooms) {
  const container = document.getElementById("roomContainer");
  container.innerHTML = "";

  if (rooms.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-400 py-10">Không tìm thấy căn phòng trống nào phù hợp với bộ lọc tìm kiếm.</p>`;
    return;
  }

  rooms.forEach((room) => {
    const titleLocation = room.location
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const viewText = room.view.replace("View ", "");
    const titleView = viewText
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    container.innerHTML += `
      <div class="room-card group flex flex-col overflow-hidden">
        <div class="relative overflow-hidden h-56">
          <img src="${room.image}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-x-4 top-4 flex flex-wrap gap-2">
            <span class="room-pill bg-slate-950/85 text-white border-transparent">📍 ${titleLocation}</span>
            <span class="room-pill bg-amber-50 text-amber-700 border-amber-100">${titleView}</span>
          </div>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div>
                <h3 class="text-xl font-semibold text-slate-900">${room.name}</h3>
                <p class="mt-2 text-sm text-slate-500 leading-6">${room.description.slice(0, 90)}...</p>
              </div>
              <span class="room-pill bg-amber-100 text-amber-700">${room.guests} khách</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <span class="room-pill">${room.area} m²</span>
              <span class="room-pill">${room.guests} khách</span>
            </div>
          </div>
          <div class="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-slate-200">
            <div>
              <p class="text-[10px] uppercase tracking-[0.24em] text-slate-400">Giá từ</p>
              <p class="text-lg font-bold text-slate-900 room-price">${formatVND(room.price)}</p>
            </div>
            <button onclick="openRoomDetails(${room.id})" class="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 whitespace-nowrap">Xem chi tiết</button>
          </div>
        </div>
      </div>
    `;
  });
}

// ================= CHI TIẾT PHÒNG & KHU VỰC BÌNH LUẬN ĐÁNH GIÁ =================
function openRoomDetails(roomId) {
  currentRoom = roomsData.find((r) => r.id === roomId);
  if (!currentRoom) return;

  const start = new Date(
    `${document.getElementById("ciInput").value}T${document.getElementById("ciTime").value}`,
  );
  const end = new Date(
    `${document.getElementById("coInput").value}T${document.getElementById("coTime").value}`,
  );
  let nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  if (nights <= 0) nights = 1;

  const total = currentRoom.price * nights;

  document.getElementById("detailRoomImg").src = currentRoom.image;
  document.getElementById("detailRoomTitle").innerText = currentRoom.name;
  document.getElementById("detailRoomMeta").innerText =
    `📍 Điểm đến: ${currentRoom.location} | 👥 Sức chứa: ${currentRoom.guests} khách`;
  document.getElementById("detailRoomArea").innerText =
    `${currentRoom.area || 0} m²`;
  document.getElementById("detailRoomView").innerText =
    currentRoom.view || "View đẹp";
  document.getElementById("detailRoomHighlights").innerText =
    currentRoom.highlights || "Vị trí đẹp, tiện nghi cao cấp.";
  document.getElementById("detailRoomDescription").innerText =
    currentRoom.description ||
    "Phòng được thiết kế sang trọng, đầy đủ tiện nghi cho kỳ nghỉ của bạn.";

  const featureList = document.getElementById("detailRoomFeatures");
  featureList.innerHTML = "";
  (currentRoom.features || []).forEach((feature) => {
    featureList.innerHTML += `
      <li class="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[13px] text-slate-700">
        <span class="text-amber-500">✓</span>${feature}
      </li>
    `;
  });

  document.getElementById("detailCheckIn").innerText =
    `${document.getElementById("ciInput").value} [${document.getElementById("ciTime").value}]`;
  document.getElementById("detailCheckOut").innerText =
    `${document.getElementById("coInput").value} [${document.getElementById("coTime").value}]`;
  document.getElementById("detailBasePrice").innerText =
    `${formatVND(currentRoom.price)} x ${nights} đêm`;
  document.getElementById("detailGrandTotal").innerText = formatVND(total);

  // Hiển thị bình luận của phòng này
  renderComments(roomId);

  document.getElementById("roomDetailsModal").classList.remove("hidden");
}

function canDeleteComment(comment) {
  if (!currentUser) return false;
  if (isAdminUser(currentUser)) return true;
  if (comment.authorEmail) return comment.authorEmail === currentUser.email;
  return comment.user === currentUser.name;
}

function deleteComment(commentId, roomId) {
  const targetComment = commentsList.find(
    (comment) => comment.id === commentId,
  );
  if (!targetComment) return;

  if (!canDeleteComment(targetComment)) {
    alert("Bạn không có quyền xóa đánh giá này.");
    return;
  }

  commentsList = commentsList.filter((comment) => comment.id !== commentId);
  localStorage.setItem("hotel_comments", JSON.stringify(commentsList));

  if (roomId) {
    renderComments(roomId);
  }
  renderAdminComments();
}

function renderComments(roomId) {
  const container = document.getElementById("commentsList");
  container.innerHTML = "";

  const filtered = getRoomComments(roomId);
  if (filtered.length === 0) {
    container.innerHTML = `<p class="text-xs text-slate-400 py-2 italic">Chưa có lượt bình luận hay đánh giá sao nào cho căn phòng này.</p>`;
    return;
  }

  filtered.forEach((c) => {
    let stars = "⭐".repeat(c.rating);
    const canDelete = canDeleteComment(c);
    container.innerHTML += `
      <div class="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs shadow-sm">
        <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-600 font-bold">${c.user.charAt(0).toUpperCase()}</span>
            <span class="font-semibold text-slate-800">${c.user}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] text-slate-400">${c.date}</span>
            ${
              canDelete
                ? `<button onclick="deleteComment('${c.id}', ${roomId})" class="text-[10px] font-semibold text-rose-600 hover:text-rose-700">Xóa</button>`
                : ""
            }
          </div>
        </div>
        <div class="flex items-center gap-1 text-amber-500 mb-2 text-[11px]">${stars}</div>
        <p class="text-slate-600 leading-6">${c.text}</p>
      </div>
    `;
  });
}

function getRoomComments(roomId) {
  const explicit = commentsList.filter((c) => c.roomId === roomId);
  if (explicit.length >= 5) return explicit;

  const autoReviews = getDefaultCommentsForRoom(roomId);
  return [...explicit, ...autoReviews].slice(0, 5);
}

function submitComment() {
  if (!currentUser) {
    alert(
      "⚠️ Hệ thống yêu cầu quý khách đăng nhập tài khoản trước khi để lại bình luận hoặc đánh giá phòng nghỉ!",
    );
    openAuthModal("login");
    return;
  }

  const textInput = document.getElementById("commentTextInput");
  const ratingSelect = document.getElementById("commentRating");
  const commentText = textInput.value.trim();

  if (!commentText) {
    alert("Vui lòng điền nội dung nhận xét trước khi gửi.");
    return;
  }

  const todayStr = new Date().toLocaleDateString("vi-VN");
  const newComment = {
    id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    roomId: currentRoom.id,
    user: currentUser.name,
    authorEmail: currentUser.email,
    rating: parseInt(ratingSelect.value),
    text: commentText,
    date: todayStr,
  };

  commentsList.push(newComment);
  localStorage.setItem("hotel_comments", JSON.stringify(commentsList));

  renderComments(currentRoom.id);
  textInput.value = "";
}

function goToPaymentStep() {
  closeModal("roomDetailsModal");

  const ciDate = document.getElementById("ciInput").value;
  const ciTime = document.getElementById("ciTime").value;
  const coDate = document.getElementById("coInput").value;
  const coTime = document.getElementById("coTime").value;

  const start = new Date(`${ciDate}T${ciTime}`);
  const end = new Date(`${coDate}T${coTime}`);
  let nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  if (nights <= 0) nights = 1;

  const basePriceTotal = currentRoom.price * nights;
  const tax = basePriceTotal * 0.12;
  const grandTotal = basePriceTotal + tax;

  document.getElementById("summaryRoomTitle").innerText = currentRoom.name;
  document.getElementById("summaryCheckIn").innerText = `${ciDate} (${ciTime})`;
  document.getElementById("summaryCheckOut").innerText =
    `${coDate} (${coTime})`;
  document.getElementById("summaryBasePrice").innerText =
    `${formatVND(currentRoom.price)} x ${nights} đêm`;
  document.getElementById("summaryTax").innerText = formatVND(tax);
  document.getElementById("summaryTotalText").innerText = formatVND(grandTotal);

  if (currentUser) {
    document.getElementById("guestEmail").value = currentUser.email;
  }

  document.getElementById("paymentModal").classList.remove("hidden");
}

function setPaymentMethod(method) {
  paymentMethod = method;
  const btnCC = document.getElementById("btnCC");
  const btnPP = document.getElementById("btnPP");
  const ccFields = document.getElementById("ccFields");
  const ppFields = document.getElementById("ppFields");

  if (method === "cc") {
    btnCC.className =
      "py-3 border-2 border-blue-600 rounded-xl bg-blue-50 font-semibold text-xs flex flex-col items-center justify-center gap-1 text-blue-800";
    btnPP.className =
      "py-3 border border-slate-200 rounded-xl text-slate-500 font-bold text-xs flex flex-col items-center justify-center gap-0.5 hover:bg-slate-50";
    ccFields.classList.remove("hidden");
    ppFields.classList.add("hidden");
    document.getElementById("ccNumber").required = true;
    document.getElementById("ccName").required = true;
  } else {
    btnPP.className =
      "py-3 border-2 border-blue-600 rounded-xl bg-blue-50 font-semibold text-xs flex flex-col items-center justify-center gap-1 text-blue-800";
    btnCC.className =
      "py-3 border border-slate-200 rounded-xl text-slate-500 font-bold text-xs flex flex-col items-center justify-center gap-0.5 hover:bg-slate-50";
    ppFields.classList.remove("hidden");
    ccFields.classList.add("hidden");
    document.getElementById("ccNumber").required = false;
    document.getElementById("ccName").required = false;
  }
}

function executePayment(e) {
  e.preventDefault();

  if (!currentUser) {
    alert(
      "⚠️ Phiên hoạt động yêu cầu quý khách đăng nhập tài khoản trước khi thanh toán đơn phòng!",
    );
    openAuthModal("login");
    return;
  }

  const ticketId = "BK-" + Math.floor(100000 + Math.random() * 900000);
  const email = document.getElementById("guestEmail").value;

  const ciDate = document.getElementById("ciInput").value;
  const ciTime = document.getElementById("ciTime").value;
  const coDate = document.getElementById("coInput").value;
  const coTime = document.getElementById("coTime").value;
  const finalPrice = document.getElementById("summaryTotalText").innerText;

  document.getElementById("successTicketId").innerText = `#${ticketId}`;
  document.getElementById("successGuestName").innerText = currentUser.name;
  document.getElementById("successRoomName").innerText = currentRoom.name;
  document.getElementById("successCheckInDate").innerText = ciDate;
  document.getElementById("successCheckInTime").innerText =
    `Giờ nhận: ${ciTime}`;
  document.getElementById("successCheckOutDate").innerText = coDate;
  document.getElementById("successCheckOutTime").innerText =
    `Giờ trả: ${coTime}`;
  document.getElementById("successTotalPaid").innerText = finalPrice;

  const newBooking = {
    ticketId,
    guestName: currentUser.name,
    email,
    roomName: currentRoom.name,
    ciDate,
    ciTime,
    coDate,
    coTime,
    total: finalPrice,
  };
  bookingsList.push(newBooking);
  localStorage.setItem("hotel_bookings", JSON.stringify(bookingsList));

  updateBookingBadge();
  document.getElementById("paymentForm").reset();

  document.getElementById("paymentModal").classList.add("hidden");
  document.getElementById("paymentSuccessModal").classList.remove("hidden");
}

// ================= LỊCH SỬ VÀ CHỨC NĂNG HỦY VÉ ĐÃ ĐẶT =================
function cancelBooking(ticketId, fromAdmin = false) {
  const booking = bookingsList.find((b) => b.ticketId === ticketId);
  if (!booking) return;

  const confirmMessage = fromAdmin
    ? `Admin có chắc chắn muốn hủy đơn phòng [${ticketId}] của khách ${booking.guestName} không?`
    : `Quý khách có chắc chắn muốn thực hiện hủy đơn phòng mang mã số [${ticketId}] này không? Sau khi xác nhận, căn phòng sẽ được mở lại cho khách hàng khác. Lưu ý: Hệ thống không tự động hoàn trả số tiền đã thanh toán; nếu muốn nhận lại tiền, vui lòng liên hệ trực tiếp với khách sạn để được hỗ trợ hoàn trả theo chính sách. Vui lòng cân nhắc trước khi xác nhận.`;

  const confirmCancel = confirm(confirmMessage);
  if (confirmCancel) {
    bookingsList = bookingsList.filter((b) => b.ticketId !== ticketId);
    localStorage.setItem("hotel_bookings", JSON.stringify(bookingsList));
    updateBookingBadge();

    if (fromAdmin) {
      renderAdminBookings();
    } else {
      openMyBookings();
    }
  }
}

function updateBookingBadge() {
  document.getElementById("bookingCountBadge").innerText = bookingsList.length;
}

function openMyBookings() {
  const listContainer = document.getElementById("myBookingsList");
  listContainer.innerHTML = "";

  const myReservations = [...bookingsList]
    .filter(
      (b) =>
        b.guestName === currentUser?.name || b.email === currentUser?.email,
    )
    .reverse();

  if (myReservations.length === 0) {
    listContainer.innerHTML = `<p class="text-center text-slate-400 py-6 text-sm">Hiện tại hệ thống chưa ghi nhận đơn phòng hoạt động nào của quý khách.</p>`;
  } else {
    myReservations.forEach((b) => {
      listContainer.innerHTML += `
        <div class="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50 relative group">
          <div class="flex justify-between items-center border-b border-slate-100 pb-2">
            <span class="text-xs font-mono font-bold text-blue-600">Mã Đơn: ${b.ticketId}</span>
            <span class="text-xs font-bold text-emerald-600">${b.total}</span>
          </div>
          <div class="text-xs space-y-1 text-slate-600 pr-24">
            <p><strong>Phòng nghỉ:</strong> ${b.roomName}</p>
            <p><strong>Khách đặt:</strong> ${b.guestName} (${b.email})</p>
            <p><strong>Thời hạn lưu trú:</strong> ${b.ciDate} [${b.ciTime}] ➔ ${b.coDate} [${b.coTime}]</p>
          </div>
          <button onclick="cancelBooking('${b.ticketId}')" class="absolute bottom-4 right-4 px-3 py-1.5 bg-white border border-rose-200 text-rose-500 hover:bg-rose-50 hover:border-rose-300 text-[10px] font-bold rounded-lg transition-colors shadow-sm">
            ✖ Hủy Phòng
          </button>
        </div>
      `;
    });
  }
  document.getElementById("myBookingsModal").classList.remove("hidden");
}

function renderAdminBookings() {
  const container = document.getElementById("adminBookingsList");
  container.innerHTML = "";

  if (bookingsList.length === 0) {
    container.innerHTML = `<p class="text-sm text-slate-400">Chưa có khách nào đặt phòng.</p>`;
    return;
  }

  bookingsList.forEach((b) => {
    container.innerHTML += `
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-slate-800">${b.roomName}</span>
          <span class="text-xs font-semibold text-blue-600">${b.ticketId}</span>
        </div>
        <p class="mt-2">Khách: ${b.guestName} (${b.email})</p>
        <p>Thời gian: ${b.ciDate} [${b.ciTime}] → ${b.coDate} [${b.coTime}]</p>
        <p class="mt-1 font-semibold text-emerald-600">${b.total}</p>
        <button onclick="cancelBooking('${b.ticketId}', true)" class="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100">
          Hủy phòng này
        </button>
      </div>
    `;
  });
}

function renderAdminComments() {
  const container = document.getElementById("adminCommentsList");
  container.innerHTML = "";

  if (commentsList.length === 0) {
    container.innerHTML = `<p class="text-sm text-slate-400">Chưa có bình luận nào.</p>`;
    return;
  }

  commentsList.forEach((comment) => {
    const roomName =
      roomsData.find((room) => room.id === comment.roomId)?.name ||
      "Phòng không xác định";
    container.innerHTML += `
      <div class="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-600">
        <div class="flex items-center justify-between gap-2">
          <div>
            <p class="font-semibold text-slate-800">${comment.user}</p>
            <p class="text-xs text-slate-400">${roomName}</p>
          </div>
          <button onclick="deleteComment('${comment.id}', ${comment.roomId})" class="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100">Xóa</button>
        </div>
        <p class="mt-2 text-slate-600">${comment.text}</p>
      </div>
    `;
  });
}

function openAdminPanel() {
  renderAdminBookings();
  renderAdminComments();
  document.getElementById("adminPanelModal").classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function closeModalOnOut(e, id) {
  if (e.target.id === id) {
    closeModal(id);
  }
}
