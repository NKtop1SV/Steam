
 // Gửi yêu cầu đến API FreeToGame để lấy danh sách game
fetch("https://www.freetogame.com/api/games")

// Chuyển dữ liệu phản hồi từ API thành JSON
.then(res => res.json())

// Xử lý dữ liệu JSON nhận được từ API
.then(res => {

    // Lấy phần tử HTML có id là games để hiển thị danh sách game
    let games = document.getElementById("games")

    // Khởi tạo chuỗi rỗng để chứa nội dung HTML của các game
    let body = ``

    // Duyệt qua từng game trong danh sách dữ liệu API trả về
    res.forEach(game => {

        // Thêm HTML của từng game vào chuỗi body
        body += `
                <div class="game"> <!-- Khung chứa thông tin một game -->

                    <img src="${game.thumbnail}"> <!-- Hiển thị ảnh đại diện của game -->

                    <h3>${game.title}</h3> <!-- Hiển thị tên game -->

                    <p>${game.publisher} </p> <!-- Hiển thị nhà phát hành game -->

                    <button id="${game.id}" onclick = "openGameDetail(${game.id})">
                    View detail
                    </button> <!-- Nút xem chi tiết, truyền ID game vào hàm -->
                </div>
        `
    });

    // Đưa toàn bộ danh sách game vào phần tử HTML có id games
    games.innerHTML = body

})

// Xử lý lỗi nếu quá trình lấy dữ liệu API gặp vấn đề
.catch(e => console.log(e.message))


// Hiển thị tên tài khoản đã đăng nhập lên trang web
document.getElementById("username").innerHTML =
    localStorage.getItem("username"); // Lấy username đã lưu trong localStorage


// Khai báo hàm đăng xuất
function logout(){

    // Xóa toàn bộ dữ liệu được lưu trong localStorage
    localStorage.clear();

    // Chuyển người dùng về trang đăng nhập
    window.location.href="index.html";

}


// Lấy phần tử HTML có id là bloxfruit
let detailbf = document.getElementById("bloxfruit")

// Gán sự kiện click cho phần tử bloxfruit
detailbf.onclick = function(){

    // Khi nhấn vào sẽ chuyển sang trang chi tiết Blox Fruits
    window.location.href = "blox-fruits-detail.html"
}


// Lấy phần tử HTML có id là forsaken
let detailfsk = document.getElementById("forsaken")

// Gán sự kiện click cho phần tử forsaken
detailfsk.onclick = function(){

    // Khi nhấn vào sẽ chuyển sang trang chi tiết Forsaken
    window.location.href = "forsaken-detail.html"
}


// Khai báo hàm mở trang chi tiết game dựa trên ID game
function openGameDetail(gameId) {

    // Chuyển sang detail.html và truyền ID game qua URL bằng query string
    window.location.href = `./detail.html?gameId=${gameId}`;
}
// Khai báo hàm tìm kiếm game
function searchGame() {

    // Lấy từ khóa người dùng nhập vào ô tìm kiếm
    let keyword = document.getElementById("searchInput").value.toLowerCase();

    // Lấy tất cả thẻ game trong trang HTML
    let games = document.querySelectorAll(".game");

    // Duyệt qua từng game
    games.forEach(game => {

        // Lấy tên game
        let name = game.querySelector("h3").innerText.toLowerCase();

        // Kiểm tra tên game có chứa từ khóa không
        if (name.includes(keyword)) {

            // Hiển thị game nếu tìm thấy
            game.style.display = "block";

        } else {

            // Ẩn game nếu không tìm thấy
            game.style.display = "none";

        }

    });

}
