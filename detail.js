// Hàm mở và hiển thị thông tin chi tiết game
async function openGame(gameId) {

    try {

        // Gọi API lấy thông tin game
        const response = await fetch(
            `https://www.freetogame.com/api/game?id=${gameId}`
        );

        // Kiểm tra API
        if (!response.ok) {
            throw new Error("Cannot get game information");
        }

        // Chuyển dữ liệu sang JSON
        const game = await response.json();

        // Lấy khu vực hiển thị thông tin
        const detailContainer = document.getElementById("game-details");

        // Hiển thị thông tin game
        detailContainer.innerHTML = `

            <!-- HERO -->
            <section class="hero">

                <div class="cover">

                    <div class="cover-title">
                        <img src="${game.thumbnail}">
                    </div>

                    <div class="cover-icon"></div>

                </div>

                <div class="game-info">

                    <div class="tag">
                        ${game.genre || "Game"}
                    </div>

                    <h1>${game.title}</h1>

                    <p class="description">
                        ${game.short_description || "No description available."}
                    </p>

                    <div class="stats">

                        <div class="stat">
                            <strong>${game.platform || "N/A"}</strong>
                            <span>Platform</span>
                        </div>

                        <div class="stat">
                            <strong>${game.genre || "N/A"}</strong>
                            <span>Genre</span>
                        </div>

                        <div class="stat">
                            <strong>${game.status || "N/A"}</strong>
                            <span>Status</span>
                        </div>

                    </div>

                    <button class="play-btn"
                            onclick="playGame()">
                        ▶ Play
                    </button>

                </div>

            </section>


            <!-- ABOUT GAME -->
            <section class="content-card">

                <h2>🎮 About ${game.title}</h2>

                <p>
                    ${game.description || game.short_description}
                </p>

            </section>


            <!-- GAME INFORMATION -->
            <section class="content-card">

                <h2>📌 Game Information</h2>

                <p><strong>Title:</strong> ${game.title}</p>

                <p><strong>Genre:</strong> ${game.genre || "N/A"}</p>

                <p><strong>Platform:</strong> ${game.platform || "N/A"}</p>

                <p><strong>Publisher:</strong> ${game.publisher || "N/A"}</p>

                <p><strong>Developer:</strong> ${game.developer || "N/A"}</p>
                <p><strong>Release Date:</strong> ${game.release_date || "N/A"}</p>

            </section>


            <!-- SYSTEM REQUIREMENTS -->
            <section class="content-card">

                <h2>💻 System Requirements</h2>

                ${
                    game.minimum_system_requirements
                    ? `
                        <p><strong>OS:</strong>
                            ${game.minimum_system_requirements.os || "N/A"}
                        </p>

                        <p><strong>Processor:</strong>
                            ${game.minimum_system_requirements.processor || "N/A"}
                        </p>

                        <p><strong>Memory:</strong>
                            ${game.minimum_system_requirements.memory || "N/A"}
                        </p>

                        <p><strong>Graphics:</strong>
                            ${game.minimum_system_requirements.graphics || "N/A"}
                        </p>

                        <p><strong>Storage:</strong>
                            ${game.minimum_system_requirements.storage || "N/A"}
                        </p>
                    `
                    : "<p>System requirements are not available.</p>"
                }

            </section>


            <!-- SCREENSHOTS -->
            <section class="content-card">

                <h2>🖼️ Screenshots</h2>

                <div class="screenshots">

                    ${
                        game.screenshots && game.screenshots.length > 0
                        ? game.screenshots.map(image => `
                            <img src="${image.image}"
                                 alt="${game.title}">
                        `).join("")
                        : "<p>No screenshots available.</p>"
                    }

                </div>

            </section>

        `;

    } catch (error) {

        console.error(error);

        document.getElementById("game-details").innerHTML =
            "<p>Cannot load game information.</p>";

    }

}


// Khi trang web tải xong
window.onload = () => {

    const params = new URLSearchParams(
        window.location.search
    );

    const gameId = params.get("gameId");

    if (gameId) {
        openGame(gameId);
    }

};


// Quay về trang chủ
function goHome() {

    window.location.href = "home.html";

}


// Nút Play
function playGame() {

    alert("steam.com");

}