let movies = [
    // {
    //     id: 1,
    //     title: "Dune: Part Two",
    //     titleVi: "Dune: Hành tinh cát - Phần 2",
    //     genres: "Hành động,viễn tưởng",
    //     duration: 166,
    //     releaseDate: "01/03/2024",
    //     status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
    //     posterUrl: "../assets/images/film-1.jpg",
    //     description: "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù gia tộc Harkonnen và đối mặt với số phận của vũ trụ.",
    //     ticketPrice: 95000,
    // },
    {
        id: 2,
        title: "Kung Fu Panda 4",
        titleVi: "Kung Fu Panda 4",
        genres: "Hoạt hình, Hài",
        duration: 94,
        releaseDate: "08/03/2024",
        status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/kung-fu-panda.jpg",
        description: "Po tiếp tục hành trình trở thành Chiến binh Rồng, đối mặt với kẻ thù mới và tìm ra người kế nhiệm.",
        ticketPrice: 80000,
    },
    {
        id: 3,
        title: "Godzilla x Kong: The New Empire",
        titleVi: "Godzilla x Kong: Đế Chế Mới",
        genres: "Hành động, viễn tưởng",
        duration: 155,
        releaseDate: "29/03/2024",
        status: 2, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-3.png",
        description: "Godzilla và Kong hợp sức chống lại mối đe dọa mới từ lòng đất.",
        ticketPrice: 80000,
    },
    {
        id: 4,
        title: "Mai",
        titleVi: "Mai",
        genres: "Tâm lý, Tình cảm",
        duration: 131,
        releaseDate: "10/02/2024",
        status: 0, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-4.png",
        description: "Câu chuyện về một người phụ nữ mạnh mẽ đối mặt với những biến cố trong cuộc sống",
        ticketPrice: 80000,
    },
    {
        id: 5,
        title: "Exhuma",
        titleVi: "Exhuma: Quật Mộ Trùng Ma",
        genres: "Kinh dị, Bí ẩn",
        duration: 134,
        releaseDate: "15/03/2024",
        status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-5.png",
        description: "Một nhóm chuyên gia phong thủy khai quật mộ cổ và đối mặt với lời nguyền đáng sợ.",
        ticketPrice: 80000,
    },
    {
        id: 6,
        title: "Dune",
        titleVi: "Dune: Hành Tinh Cát",
        genres: "Kịch tính, Viễn tưởng",
        duration: 133,
        releaseDate: "15/03/2024",
        status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/backGround-page.png",
        description: "Câu chuyện về cuộc hành trình của Paul Atreides, một chàng trai trẻ tài năng và rực rỡ, sinh ra với số phận vĩ đại vượt quá sự hiểu biết của mình.",
        ticketPrice: 80000,
    },
];

// localStorage.setItem("movies", JSON.stringify(movies));
let listMovie = JSON.parse(localStorage.getItem("movies")) || [];


let btnManager = document.getElementById("btn-manager");

let listTable = document.getElementById("list-item");
let tarStatus = document.querySelector(".tar-status");

let btnAdd = document.getElementById("btn-add");
//add
let containerAdd = document.getElementById("container-add");
let btnClose = document.getElementById("close");
let btnCancel = document.getElementById("btn-cancel");

//Update
let containerUpdate = document.getElementById("container-update");
//close-update
let btnCloseUpdate = document.getElementById("close-update");
let btnCancelUpdate = document.getElementById("btn-cancel-update");
let totalFilmOfPage = document.getElementById("totalFilm");


//Đăn xuất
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


//nut bấm qua quản lý vé
let btnTicketManage = document.getElementById("btn-ticketsManager");
btnTicketManage.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "buyTickets.html";
});


//status
const getStatusBadge = (statusId) => {
    let text = "";
    let className = "";
    switch (statusId) {
        case 0:
            text = "Đã chiếu";
            className = "end-status";
            break;
        case 1:
            text = "Đang chiếu";
            className = "tar-status";
            break;
        case 2:
            text = "Sắp chiếu";
            className = "upcoming-status";
            break;
        default:
            text = "Không xác định";
            className = "";
            break;
    }

    return `<div class="${className}">${text}</div>`;
}

let currentPage = 1;
let itemsPerPage = 5;

//render danh sach
let renderList = () => {
    if(Array.isArray(listMovie)){
        let html = "";

        let start = (currentPage - 1) * itemsPerPage;
        let end = start + itemsPerPage;

        let paginatedList = listMovie.slice(start, end);
        //render-foreach
        paginatedList.forEach((element, index) => {
        //     let genresButton = element.genres.split(",").map(gen => `<button class="button">${gen.trim()}</button>`).join("");
        let realIndex = start + index;

            html += `
                <tr>
                    <td><img class="img" src="${element.posterUrl}"></td>
                    <td>
                        <h3 class="title">${element.title}</h3>
                        <p class="content">${element.titleVi}</p>
                    </td>
                    <td class="status-item">
                        <div class="button-item">
                            <button class="button">${element.genres}</button>
                        </div>                        
                    </td>
                    <td class="time">${element.duration} phút</td>
                    <td class="date">${element.releaseDate}</td>
                    <td class="status-item">
                        ${getStatusBadge(element.status)}
                    </td>
                    <td>
                        <img onclick="handleEdit(${realIndex})" class="btn-edit" src="/assets/icons/btnEdit.png">
                        <img onclick="handleDelete(${realIndex})" class="btn-delete" src="/assets/icons/btnDelete.png">
                    </td>
                </tr>
            `;
        });

        listTable.innerHTML = html;
        
        renderPagination()
        countTotalFilm();
        
        totalFilmOfPage.innerText = paginatedList.length;
    }
}

//ham phan trang
let renderPagination = () => {
    let totalPages = Math.ceil(listMovie.length / itemsPerPage);
    let pagination = document.querySelector(".foot-page");

    let html = "";

    html += `<button onclick="changePage(${currentPage - 1})">&lt;</button>`;

    for(let i = 1; i <= totalPages; i++){
        html += `
            <button onclick="changePage(${i})" 
                style="${i === currentPage ? 'font-weight:bold' : ''}">
                ${i}
            </button>
        `;
    }

    // nút next
    html += `<button onclick="changePage(${currentPage + 1})">&gt;</button>`;

    pagination.innerHTML = html;
}

//ham doi trang
let changePage = (page) => {
    let totalPages = Math.ceil(listMovie.length / itemsPerPage);

    if(page < 1 || page > totalPages) return;

    currentPage = page;
    renderList();
}


//Tìm kiếm theo tên film
let btnSearch = document.getElementById("btn-search");
btnSearch.addEventListener("input", () => {
    let inputSearch = btnSearch.value.trim();

    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.title.toLowerCase().includes(inputSearch.toLowerCase()) || element.titleVi.toLowerCase().includes(inputSearch.toLowerCase());
    });
    currentPage = 1;
    renderList();
})


//Tinsh thong so theo status
let totalAllFilm = document.getElementById("totalAllFilm");
let totalFilm = document.getElementById("total");
let statusShowing = document.getElementById("nowShowing");
let statusCommingSoon = document.getElementById("commingSoon");
let statusEnd = document.getElementById("endStatus");


//Bang thong ke
let countTotalFilm = () => {
    totalAllFilm.innerText = listMovie.length;
    totalFilm.innerText = listMovie.length;
    statusShowing.innerText = listMovie.filter(e => e.status === 1).length;
    statusCommingSoon.innerText = listMovie.filter(e => e.status === 2).length;
    statusEnd.innerText = listMovie.filter(e => e.status === 0).length;
    
}


//lọc theo Status
let btnAll = document.getElementById("btn-all")
let btnShowing = document.getElementById("btn-showing");
let btnCommingSoon = document.getElementById("btn-commingSoon");
let btnEnd = document.getElementById("btn-end");

btnShowing.addEventListener("click", () => {
    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.status === 1;
    });
    renderList();
});

btnCommingSoon.addEventListener("click", () => {
    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.status === 2;
    });
    renderList();
});

btnEnd.addEventListener("click", () => {
    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.status === 0;
    });
    renderList();
});

btnAll.addEventListener("click", () => {
    listMovie = JSON.parse(localStorage.getItem("movies")) || [];  
    renderList();
})
//---------------------


//Xoa
let handleDelete = (index) => {
    Swal.fire({
    title: `Xác nhận xóa phim`,
    text: `Bạn có chắc chắn muốn xóa phim "${listMovie[index].title}" không? Hành động này không thể hoàn tác.`,
    icon: "error",
    background:"#1e1e2e",
    color: "white",
    showCancelButton: true,
    cancelButtonColor: "#475569",
    cancelButtonText: "Hủy",
    confirmButtonColor: "#d33",
    confirmButtonText: "Xóa ngay!"
    }).then((result) => {
    if (result.isConfirmed){
        listMovie.splice(index, 1);
        localStorage.setItem("movies", JSON.stringify(listMovie));
        renderList();

        Swal.fire({
        iconColor: "#2ecc71",
        background: "#1a1d21",
        color: "#ffffff",
        title: "Deleted!",
        text: `Film Đã Xóa Thành Công`,
        icon: "success"
    });
    } 
        
    });
}

//huy-click
btnClose.addEventListener("click" , () => {
    containerAdd.style.display = "none";
})
btnCancel.addEventListener("click", () => {
    containerAdd.style.display = "none";
})

//Them-click - Hien thị bảng
btnAdd.addEventListener("click" , () => {
    containerAdd.style.display = "block";
})




//Thêm
let filmName = document.getElementById("filmName");
let selectTypeFilm = document.getElementById("select-film");
let filmTime = document.getElementById("filmTime");
let date = document.getElementById("date");
let statusFilm = document.getElementById("statusFilm");
let priceFilm = document.getElementById("priceFilm");
let urlFilm = document.getElementById("urlFilm");
let btnUpload = document.getElementById("btn-upload");
let contentFilm = document.getElementById("content-film");

let btnAddFilm = document.getElementById("btn-add-submit");

btnAddFilm.addEventListener("click", () => {
    let title = filmName.value.trim();
    let genres = selectTypeFilm.value;
    let duration = filmTime.value.trim();
    let releaseDate = date.value.trim();
    let status = Number(statusFilm.value); 
    let ticketPrice = priceFilm.value.trim(); 
    let posterUrl = urlFilm.value.trim();
    let description = contentFilm.value.trim(); 

    if(!title || !duration || !releaseDate || !posterUrl || !ticketPrice){
        Swal.fire({
        icon: "error",
        background:"#1a1d21",
        color: "white",
        title: "Vui lòng kiểm tra lại và nhập đầy đủ thông tin!",
        alert: () => {
            let container = document.querySelector(".swal2-container");
            if(container){
                container.style.zIndex = '11000';
            } 
        }
        });
        return;
    }

    if (isNaN(duration) || Number(duration) <= 0) {
        Swal.fire({
        icon: "error",
        background:"#1a1d21",
        color: "white",
        title: "THỜI LƯỢNG nhập KHÔNG hợp lê!",
        alert: () => {
            let container = document.querySelector(".swal2-container");
            if(container){
                container.style.zIndex = '11000';
            } 
        }
        });
        return;
    }  
    
    if (isNaN(ticketPrice) || Number(ticketPrice) <= 0) {
        Swal.fire({
        icon: "error",
        background:"#1a1d21",
        color: "white",
        title: "GIÁ VÉ nhập KHÔNG hợp lê!",
        alert: () => {
            let container = document.querySelector(".swal2-container");
            if(container){
                container.style.zIndex = '11000';
            } 
        }
        });
        return;
    }   

    newFilm = {
        id: listMovie.length > 0 ? listMovie[listMovie.length-1].id + 1 : 1,
        title,
        titleVi: title,
        genres,
        duration,
        releaseDate,
        status,
        ticketPrice,
        posterUrl,
        description,
    }

    listMovie.push(newFilm);
    Swal.fire({
            icon: 'success',
            title: 'Thêm thành công!',
            text: `Phim ${title} đã được thêm vào danh sách.`,
            background: "#1a1d21",
            color: "#ffffff",
            timer: 2000,
            showConfirmButton: false
        });


    
    localStorage.setItem("movies", JSON.stringify(listMovie));
    
    renderList();

    containerAdd.style.display = "none";

    filmName.value = "";
    filmTime.value = "";
    date.value = "";
    priceFilm.value = "";
    urlFilm.value = "";
    contentFilm.value = "";

    
});


//Edit

let indexEdit = -1;

btnCancelUpdate.addEventListener("click", () => {
    containerUpdate.style.display = "none";
});
btnCloseUpdate.addEventListener("click", () => {
    containerUpdate.style.display = "none";
});

let nameFilm = document.getElementById("nameFilm");
let updateTypeFilm = document.getElementById("select-update-film");
let udTimeFilm = document.getElementById("udtimeFilm");
let dateShow = document.getElementById("dateShow");
let descriptionUpdate = document.getElementById("descriptionUpdate");
let urlUpdate = document.getElementById("urlUpdate");
let statusUpdate = document.getElementById("statusUpdate");
let priceUpdate = document.getElementById("priceUpdate");

let handleEdit = (index) => {
    containerUpdate.style.display = "flex";
    
    nameFilm.value = listMovie[index].title;
    updateTypeFilm.value = listMovie[index].genres;
    udTimeFilm.value = listMovie[index].duration;
    dateShow.value = listMovie[index].releaseDate;
    descriptionUpdate.value = listMovie[index].description;
    urlUpdate.value = listMovie[index].posterUrl;
    statusUpdate.value = listMovie[index].status;
    priceUpdate.value = listMovie[index].ticketPrice;

    indexEdit = index;
}

let btnUpdate = document.querySelector("#container-update #btn-update");
btnUpdate.addEventListener("click", () => {
    if(indexEdit !== -1){
        let updateFilm = {
            id: listMovie[indexEdit].id,
            title: nameFilm.value.trim(),
            titleVi: nameFilm.value.trim(),
            genres: updateTypeFilm.value,
            duration: udTimeFilm.value.trim(),
            releaseDate: dateShow.value.trim(),
            description: descriptionUpdate.value.trim(),
            posterUrl: urlUpdate.value.trim(),
            status: Number(statusUpdate.value),
            ticketPrice: priceUpdate.value.trim(),
        }

        if(!updateFilm.title || !updateFilm.duration || !updateFilm.releaseDate || !updateFilm.posterUrl || !updateFilm.ticketPrice){
        Swal.fire({
        icon: "error",
        background:"#1a1d21",
        color: "white",
        title: "Vui lòng kiểm tra lại và nhập đầy đủ thông tin!",
        alert: () => {
            let container = document.querySelector(".swal2-container");
            if(container){
                container.style.zIndex = '11000';
            } 
        }
        });
        return;
    }

        if (isNaN(updateFilm.duration) || Number(updateFilm.duration) <= 0) {
        Swal.fire({
        icon: "error",
        background:"#1a1d21",
        color: "white",
        title: "THỜI LƯỢNG nhập KHÔNG hợp lê!",
        alert: () => {
            let container = document.querySelector(".swal2-container");
            if(container){
                container.style.zIndex = '11000';
            } 
        }
        });
        return;
    }  
    
    if (isNaN(updateFilm.ticketPrice) || Number(updateFilm.ticketPrice) <= 0) {
        Swal.fire({
        icon: "error",
        background:"#1a1d21",
        color: "white",
        title: "GIÁ VÉ nhập KHÔNG hợp lê!",
        alert: () => {
            let container = document.querySelector(".swal2-container");
            if(container){
                container.style.zIndex = '11000';
            } 
        }
        });
        return;
    }
       
    listMovie[indexEdit] = updateFilm;


    localStorage.setItem("movies", JSON.stringify(listMovie));


    Swal.fire({
        icon: 'success',
        title: `Phim "${updateFilm.title}" đã được cập nhật`,
        timer: 1500,
        showConfirmButton: false,
        background: "#1a1d21",
        color: "#ffffff"
    });


    renderList();
    containerUpdate.style.display = "none";
    indexEdit = -1; 

    }
})



renderList();