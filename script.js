const envelope = document.getElementById("envelope");
const music = document.getElementById("music");

const detail = "<ul><li><b>Thời gian:</b> Từ 08:15, ngày 26 tháng 12 năm 2026</li><li><b>Địa điểm:</b> Học viện Ngân hàng, số 12 Chùa Bộc, Hà Nội</li></ul>";

function invitation(name, paragraphs) {
  return {
    name: name,
    message: paragraphs.map(function (p) { return "<p>" + p + "</p>"; }).join("") + detail
  };
}

const invitations = {
  ba: invitation("Bà", [
    "Bà là người đã chăm lo cho mp từ những ngày mp còn nhỏ. Nhờ có tình yêu thương và sự chăm sóc của bà mà mp mới có thể trưởng thành như ngày hôm nay. Mp biết ơn và yêu bà rất nhiều!",
    "Trân trọng mời bà đến tham dự và lưu giữ cùng mp những kỷ niệm đẹp trong ngày tốt nghiệp."
  ]),

  bo: invitation("Bố", [
    "Bố thường hay mắng mp nhưng mp biết đằng sau những lời mắng ấy luôn là tình yêu thương và sự lo lắng. Bố lúc nào cũng âm thầm ủng hộ, giúp đỡ và dõi theo mp. Cảm ơn bố vì đã luôn là chỗ dựa vững chắc của mp!",
    "Mp rất mong bố sẽ có mặt trong ngày tốt nghiệp và cùng mp lưu giữ khoảnh khắc đặc biệt này."
  ]),

  panh: invitation("Panh", [
    "Chúng mình quen nhau từ bé, từng chuyển trường, từng cãi nhau nhưng cuối cùng vẫn luôn là bạn của nhau. Cảm ơn Panh vì đã cùng mp đi qua thật nhiều năm tháng và vẫn giữ tình bạn này đến tận bây giờ!",
    "Trân trọng mời Panh đến tham dự ngày tốt nghiệp và cùng mp lưu giữ thêm một kỷ niệm thật đẹp nhé!"
  ]),

  thao: invitation("Thảo", [
    "Từ những ngày quen nhau ở ký túc xá, chúng mình đã cùng nhau trải qua biết bao chuyện vui buồn. Mp luôn trân trọng tình bạn này và cảm thấy thật may mắn vì đã gặp được Thảo trong những năm tháng đại học. Cảm ơn Thảo vì đã luôn ở bên mp!",
    "Trân trọng mời Thảo đến tham dự ngày tốt nghiệp của mp nhé!"
  ]),

  trunggia: invitation("Mọi người", [
    "Từ những năm cấp 3 đến tận bây giờ, chúng ta vẫn luôn giữ được tình cảm và sự gắn bó đặc biệt. Cảm ơn mọi người vì đã cùng nhau tạo nên thật nhiều kỷ niệm đẹp và luôn mang đến cho mp cảm giác thân thương như một gia đình!",
    "Rất mong mọi người sẽ đến chung vui và chụp cùng mp những bức ảnh thật đẹp trong ngày tốt nghiệp."
  ]),

  anhbeo: invitation("Anh béo", [
    "Cảm ơn anh vì đã luôn đồng hành và có mặt trong những ngày trọng đại của em. Dù anh hơi khó tính, hay cằn nhằn và đôi khi rất ghê gớm, nhưng em biết tất cả đều xuất phát từ sự yêu thương và lo lắng cho em. Em thật sự rất trân trọng anh!",
    "Em mong anh sẽ đến chung vui và chứng kiến khoảnh khắc đặc biệt này cùng em."
  ]),

  chichun: invitation("Chị Chún", [
    "Từ khi đi làm, em cảm thấy mình thật may mắn vì đã gặp được một người như chị. Cảm ơn chị vì đã luôn yêu thương, chỉ bảo, giúp đỡ và đồng hành cùng em. Em sẽ luôn trân trọng tình cảm đặc biệt này!",
    "Em rất mong chị sẽ đến tham dự và lưu giữ cùng em những kỷ niệm thật đẹp trong ngày tốt nghiệp."
  ]),

  manh: invitation("Mánh", [
    "Mánh là một người mà mp thương và yêu rất nhiều. Cảm ơn m vì đã xuất hiện trong cuộc đời mp, cùng mp làm việc, cùng mp trải qua nhiều chuyện và luôn cố gắng thấu hiểu mp.",
    "Mp thật sự trân trọng sự đồng hành và tình cảm mà m dành cho mp. Cảm ơn m vì đã luôn ở đó, để những năm tháng của mp trở nên ý nghĩa và đáng nhớ hơn rất nhiều!",
    "Mp rất mong Mánh sẽ đến chung vui và lưu giữ cùng mp kỷ niệm đặc biệt trong ngày tốt nghiệp nhé!"
  ]),

  ngocminh: invitation("Ngọc Minh", [
    "Mp luôn cảm thấy giữa mp và m có một mối quan hệ rất đặc biệt. Vì vậy, mp thật lòng luôn muốn giúp đỡ và đồng hành cùng m khi m cần. Cảm ơn m vì đã xuất hiện và trở thành một người quan trọng trong cuộc sống của mp!",
    "Mp rất mong m sẽ đến tham dự ngày tốt nghiệp và cùng mp lưu giữ kỷ niệm này nhé!"
  ]),

  nckh: invitation("Chị Trang, Thảo Trang, Kim Quyên và em Ánh", [
    "Cảm ơn mọi người vì đã cùng mp đồng hành trong một chặng đường thật đáng nhớ. Chúng ta đã cùng nhau cố gắng, hỗ trợ và trải qua rất nhiều kỷ niệm. Mp thật sự trân trọng tình cảm của mọi người!",
    "Trân trọng mời mọi người đến tham dự và lưu giữ những kỷ niệm đẹp trong ngày tốt nghiệp của mp nhé!"
  ]),

  emngoc: invitation("Em Ngọc", [
    "Cảm ơn em vì đã luôn đồng hành, hỗ trợ và giúp đỡ chị trong suốt thời gian qua. Chị rất trân trọng sự nhiệt tình, tình cảm và những điều em đã dành cho chị. Nhờ có em mà chặng đường hoạt động của chị trở nên ý nghĩa hơn rất nhiều!",
    "Chị rất mong em sẽ đến chung vui và lưu giữ cùng chị những kỷ niệm đẹp trong ngày tốt nghiệp."
  ]),

  phuonganh: invitation("Chị Phương Anh", [
    "Sau một chặng đường dài học tập và cố gắng, cuối cùng em cũng đã chính thức tốt nghiệp rồi! Em rất vui và muốn chia sẻ khoảnh khắc đặc biệt này với những người đã luôn yêu thương, quan tâm và xuất hiện trong cuộc đời em.",
    "Em rất mong chị sẽ sắp xếp thời gian đến tham dự, chung vui và cùng em lưu giữ những kỷ niệm thật đẹp trong ngày tốt nghiệp nhé!"
  ]),

  an: invitation("Anh An", [
    "Sau bao ngày tháng học tập và cố gắng, cuối cùng em cũng đã hoàn thành chặng đường đại học và chính thức tốt nghiệp rồi! Em muốn gửi lời thông báo đặc biệt này đến anh và rất mong anh sẽ đến chung vui cùng em.",
    "Sự có mặt của anh trong ngày ý nghĩa này chắc chắn sẽ khiến niềm vui tốt nghiệp của em trở nên trọn vẹn và đáng nhớ hơn rất nhiều!"
  ]),

  tuyet: invitation("Chị Tuyết", [
    "Sau một chặng đường dài học tập, cố gắng và trưởng thành, cuối cùng em cũng đã chính thức tốt nghiệp rồi! Em rất vui vì có thể chia sẻ cột mốc đặc biệt này với những người mà em luôn yêu quý và trân trọng.",
    "Em rất mong chị sẽ đến tham dự, chung vui và cùng em lưu giữ một kỷ niệm thật đẹp trong ngày tốt nghiệp nhé!"
  ]),

  chuot: invitation("Anh Chuột", [
    "Sau bao năm học tập và nỗ lực, cuối cùng em cũng đã hoàn thành chặng đường đại học và chính thức tốt nghiệp rồi! Em muốn gửi lời thông báo này đến anh và hy vọng anh sẽ đến chung vui cùng em trong ngày đặc biệt này.",
    "Sự có mặt của anh sẽ là một điều rất ý nghĩa, giúp niềm vui tốt nghiệp của em trở nên trọn vẹn hơn!"
  ])
};

const params = new URLSearchParams(window.location.search);
const code = params.get("to") || "ba";
const selected = invitations[code] || invitations.ba;

document.getElementById("recipient").textContent = selected.name;
document.getElementById("letterTitle").textContent = "Dear " + selected.name + ",";
document.getElementById("letterMessage").innerHTML = selected.message;

envelope.addEventListener("click", function () {
  if (!envelope.classList.contains("open")) {
    envelope.classList.add("open");
    music.play().catch(function () {
      console.log("Trình duyệt chưa cho phép phát nhạc");
    });
  }
});
