let mocks = [
    {
        id: 1001,
        ticketCode: "VE-1001",
        customerName: "Nguyễn Văn A",
        customerPhone: "0987654321",
        movieId: 1,
        movieTitle: "Dune: Hành Tinh Cát - Phần 2",
        showDate: "2026-03-15",
        showTime: "10:00",
        seats: ["F12", "F13"],
        seatCount: 2,
        pricePerSeat: 90000,
        totalAmount: 180000,
        paymentMethod: 0, //0: Tiền mặt, 1.Chuyển khoản, 2.Thẻ ngân hàng, 3.Ví điện tử, 4.khác
        paymentStatus: true,
        createdAt: "2026-03-10T14:30:00Z",
        note: "Khách yêu cầu ghế gần lối đi",
        statusDisplay: "Đã Thanh Toán",
    },
    {
        id: 1002,
        ticketCode: "VE-1002",
        customerName: "Trần Thị B",
        customerPhone: "0912654321",
        movieId: 4,
        movieTitle: "Mai",
        showDate: "2026-03-16",
        showTime: "13:30",
        seats: ["G5"],
        seatCount: 1,
        pricePerSeat: 90000,
        totalAmount: 90000,
        paymentMethod: 1, //0: Tiền mặt, 1.Chuyển khoản, 2.Thẻ ngân hàng, 3.Ví điện tử, 4.khác
        paymentStatus: false,
        createdAt: "2026-03-11T09:15:00Z",
        note: "",
        statusDisplay: "Chờ xử lý",
    },
    {
        id: 1003,
        ticketCode: "VE-1003",
        customerName: "Lê Văn C",
        customerPhone: "0905654321",
        movieId: 2,
        movieTitle: "Kung Fu Panda 4",
        showDate: "2026-03-17",
        showTime: "19:00",
        seats: ["H10", "H11", "H12"],
        seatCount: 3,
        pricePerSeat: 90000,
        totalAmount: 270000,
        paymentMethod: 2, //0: Tiền mặt, 1.Chuyển khoản, 2.Thẻ ngân hàng, 3.Ví điện tử, 4.khác
        paymentStatus: true,
        createdAt: "2026-03-12T16:45:00Z",
        note: "Combo bắp nước tặng kèm",
        statusDisplay: "Đã Thanh Toán",
    },
    {
        id: 1004,
        ticketCode: "VE-1004",
        customerName: "Phạm Minh D",
        customerPhone: "0853654321",
        movieId: 5,
        movieTitle: "Exhuma: Quật Mộ Trùng Ma",
        showDate: "2026-03-14",
        showTime: "21:45",
        seats: ["E8"],
        seatCount: 1,
        pricePerSeat: 90000,
        totalAmount: 90000,
        paymentMethod: 0, //0: Tiền mặt, 1.Chuyển khoản, 2.Thẻ ngân hàng, 3.Ví điện tử, 4.khác
        paymentStatus: false,
        createdAt: "2026-03-13T11:20:00Z",
        note: "Khách hủy do bận đột xuất",
        statusDisplay: "Đã hủy",
    },
    {
        id: 1005,
        ticketCode: "VE-1005",
        customerName: "Hoàng Yến E",
        customerPhone: "0977654321",
        movieId: 3,
        movieTitle: "Godzilla x Kong: Đế Chế Mới",
        showDate: "2026-03-18",
        showTime: "09:15",
        seats: ["D4", "D5"],
        seatCount: 2,
        pricePerSeat: 90000,
        totalAmount: 180000,
        paymentMethod: 0, //0: Tiền mặt, 1.Chuyển khoản, 2.Thẻ ngân hàng, 3.Ví điện tử, 4.khác
        paymentStatus: false,
        createdAt: "2026-03-02T08:50:00Z",
        note: "Chờ xác nhận thanh toán chuyển khoản",
        statusDisplay: "Chờ xử lý",
    },
];

// localStorage.setItem("tickets", JSON.stringify(mocks));
let ticketList = JSON.parse(localStorage.getItem("tickets"));



let logOut = document.getElementById("log-out");
logOut.addEventListener("click", () => {
    Swal.fire({
    title: "Bạn có muốn đăng xuất?",
    text: "Hành động này sẽ kết thúc phiên làm việc của bạn.",
    icon: "warning",
    background:"#363433",
    color: "white",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Đồng ý",
    cancelButtonText: "Hủy",
    reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem("userToken");
            window.location.replace("index.html");
        }
    });
});

let filmManage = document.getElementById("btn-manager");
filmManage.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "admin.html";
});


//status
const getStatusBadge = (statusDisplay) => {
    let status = (statusDisplay || "").toLowerCase().trim()

    let text = statusDisplay;
    let className = "";
    switch (status) {
        case 'đã thanh toán':
            className = "status-paid";
            break;
        case 'chờ xử lý':
            className = "status-pending-processing";
            break;
        case 'đã hủy':
            className = "status-cancelled";
            break;
        default:
            text = "Không xác định";
            className = "";
            break;
    }

    return {text, className};
}

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN').format(amount) + "đ";
}

let elementList = document.getElementById("tbody-list");

// render tickets
let renderListPerson = () => {
    if(Array.isArray(ticketList)){
        let html = "";
        ticketList.forEach((element, index) => {
            let statusBadge = getStatusBadge(element.statusDisplay);
            html += `
                <tr>
                    <td><span class="idTicket">${element.ticketCode}</span></td>
                    <td>
                        <p class="name">${element.customerName}</p>
                        <p class="phone">${element.customerPhone}</p>
                    </td>
                    <td><span class="title">${element.movieTitle}</span></td>
                    <td>
                        <p class="time">${element.showTime}</p>
                        <p class="date">${element.showDate}</p>
                    </td>
                    <td>
                        <button class="chair">${element.seats}</button>
                    </td>
                    <td><span class="price">${formatCurrency(element.totalAmount)}</span></td>
                    <td>
                        <button class="${statusBadge.className}">${statusBadge.text}</button>
                    </td>
                    <td>
                        <img id="btn-update" class="btn-edit" src="/assets/icons/btnEdit.png">
                        <img id="btn-delete" class="btn-delete" src="/assets/icons/btnDelete.png">
                    </td>
                </tr>
            `
        });
        elementList.innerHTML = html;
        dataSet();
    }
}


//Tim kiem ma ve , ten khach
let inputSearch = document.getElementById("inputSearch");
inputSearch.addEventListener("input", () => {
    let search = inputSearch.value.trim();
    let listTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    ticketList =  listTickets.filter((element) =>  {
        return element.ticketCode.toLowerCase().includes(search.toLowerCase()) || element.customerName.toLowerCase().includes(search.toLowerCase());
    })
    renderListPerson();
    
});


//xu lys du lieu
let totalTicket = document.getElementById("totalTicket");
let totalPrice = document.getElementById("totalPrice");
let quantityTicketMiss = document.getElementById("quantityTicketMiss");
let quantityFilm = document.querySelector(".quantityFilm");
let totalFilmPage = document.querySelector(".totalFilmPage");
let totalAllFilm = document.querySelector(".totalAllFilm");

let dataSet = () => {
    totalTicket.innerText = ticketList.length;
    let resultPrice = ticketList.reduce((acc, cur) => {
        return acc + cur.totalAmount;
    }, 0);
    totalPrice.innerText = formatCurrency(resultPrice);

    let quantityMiss = ticketList.filter((e) => {
        return (e.statusDisplay || "").toLowerCase().trim() === "chờ xử lý";
    });
    quantityTicketMiss.innerText = quantityMiss.length;

    totalAllFilm.innerText = ticketList.length;
}



renderListPerson();