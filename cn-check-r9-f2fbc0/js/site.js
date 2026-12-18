"use strict";
document.querySelectorAll("[data-plan]").forEach(function(link) {
  link.addEventListener("click", function() {
    var select = document.getElementById("sponsor-plan-select");
    if (select) select.value = link.dataset.plan;
  });
});
var sponsorForm = document.getElementById("sponsor-form");
if (sponsorForm) {
  sponsorForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!sponsorForm.reportValidity()) return;
    var data = new FormData(sponsorForm);
    var plan = sponsorForm.elements.plan;
    var planName = plan.options[plan.selectedIndex].textContent;
    var body = ["大相撲さいたま場所実行委員会 御中", "", "協賛について相談を希望します。", "",
      "希望プラン：" + planName, "会社名：" + data.get("company"), "ご担当者名：" + data.get("name"),
      "メール：" + data.get("email"), "電話：" + (data.get("phone") || "未入力"), "",
      "ご相談内容：", data.get("message") || "", "", "※このメールは相談の依頼であり、契約や座席確保の確定ではありません。"].join("\n");
    window.location.href = "mailto:" + sponsorForm.dataset.mail + "?subject=" + encodeURIComponent("【大相撲さいたま場所】協賛の相談 / " + data.get("company")) + "&body=" + encodeURIComponent(body);
  });
  var sponsorSubmit = document.getElementById("sponsor-submit");
  if (sponsorSubmit) sponsorSubmit.disabled = false;
}
