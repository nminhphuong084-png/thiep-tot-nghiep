const envelope = document.getElementById("envelope");
const music = document.getElementById("music");

envelope.addEventListener("click", function () {
  if (!envelope.classList.contains("open")) {
    envelope.classList.add("open");

    // Trình duyệt chỉ cho phát nhạc sau khi người dùng bấm
    music.play().catch(function () {
      console.log("Chưa thể phát nhạc");
    });
  }
});
