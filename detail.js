
// Hàm mở và hiển thị thông tin chi tiết của game theo gameId
async function openGame(gameId) {

    // Gửi yêu cầu đến API FreeToGame để lấy thông tin game
    const results = await fetch(`https://www.freetogame.com/api/game?id=${gameId}`)

    // Chuyển dữ liệu nhận được từ API sang định dạng JSON
    const game = await results.json()

    // Lấy phần tử HTML có id là "game-details"
    const detailContainer = document.getElementById("game-details")

    // Chèn thông tin game vào bên trong phần tử HTML
    // Các giá trị ${...} được lấy từ dữ liệu API
    detailContainer.innerHTML = `
        <section class="hero" id = "game-details">

            <!-- Ảnh bìa game -->
            <div class="cover">

                <div class="cover-title">
                   <!-- Hiển thị ảnh thumbnail của game -->
                   <img src="${game.thumbnail}">
                </div>

                <div class="cover-icon">
                   <!-- Khu vực dùng để hiển thị biểu tượng game -->
                </div>

            </div>


            <!-- Thông tin game -->
            <div class="game-info">

                <!-- Hiển thị thể loại game -->
                <div class="tag">
                    ADVENTURE • FIGHTING
                </div>

                <!-- Hiển thị tên game lấy từ API -->
                <h1>
                    ${game.title}
                </h1>

                <!-- Hiển thị mô tả ngắn của game -->
                <p class="description">
                    ${game.short_description}
                </p>


                <!-- Thông tin -->
                <div class="stats">

                    <!-- Hiển thị phần trăm đánh giá -->
                    <div class="stat">
                        <strong>⭐ 93%</strong>
                        <span>Rating</span>
                    </div>

                    <!-- Hiển thị số lượng người chơi -->
                    <div class="stat">
                        <strong> 700K</strong>
                        <span>Players</span>
                    </div>

                    <!-- Hiển thị giới hạn cấp độ -->
                    <div class="stat">
                        <strong> 2800</strong>
                        <span>Level Cap</span>
                    </div>

                </div>


                <!-- Nút Play -->
                <button class="play-btn"
                        onclick="playGame()">

                    ▶ Play

                </button>

            </div>

        </section>
    `
}

// Chạy hàm này khi trang web tải xong
window.onload = () => {

    // Lấy các tham số trên URL
    const params = new URLSearchParams(window.location.search);

    // Lấy giá trị gameId từ URL
    const gameId = params.get("gameId");

    // Gọi hàm openGame để hiển thị game tương ứng
    openGame(gameId);
}

// Hàm quay về trang chủ
function goHome() {

    // Chuyển hướng trình duyệt về trang home.html
    window.location.href =
        "home.html";

}


// Nút Play
function playGame() {

    // Hiển thị thông báo khi người dùng nhấn nút Play
    alert(
        "roblox.com"
    );

}
