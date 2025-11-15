const images = ["img1.jpg","img2.jpg","img3.jpg","img4.jpg"];
const descriptions = [
  "كنت دايما بخاف اقول كلام حلو",
  "من حيث اني يعني لو قلت هبقي محنو وبتاع او كرنج",
  "بس اكتشفت لو انا فضلت فنفس النقطة مباخدش الريسك فا هيضيع مني كل حاجة"
 , "عارف ان الويب سايت مش قد كدة يعني بس حاولت اعمل حاجة تفضل دايمه وافكرك انك علي بالي مهما كان"
];
let currentIndex = 0;

function openImage(index){
  currentIndex = index;
  document.querySelector(".viewer").style.display = "block";
  document.getElementById("big-img").src = images[index];
  document.getElementById("img-text").innerText = descriptions[index];
  if(index === images.length-1){
    document.querySelector(".next-btn").style.display = "none";
    document.querySelector(".msg-btn").style.display = "inline-block";
  } else {
    document.querySelector(".next-btn").style.display = "inline-block";
    document.querySelector(".msg-btn").style.display = "none";
  }
}

function nextImage(){
  if(currentIndex < images.length-1){
    openImage(currentIndex+1);
  }
}

function showMessage(){
  document.querySelector(".gallery-container").style.display="none";
  const msgScreen = document.querySelector(".msg-screen");
  msgScreen.style.display="block";
  msgScreen.classList.add("show");
  document.getElementById("final-message").innerText="هنا الرسالة اللي انت هتكتبها ♥";
}
function showMessage(){
  document.querySelector(".gallery-container").style.display="none";
  document.querySelector(".msg-screen").style.display="block";
  document.getElementById("final-message").innerText="هنا الرسالة اللي انت هتكتبها ♥";

  // إضافة alert بعد الضغط على MESSAGE
  alert("مشعارف ابدا منين ولا منين احنا اه مكملناش مع بعض شهر وبعدين متكلمناش تاني بس انا حقيقي مشعايز حد غيرك ولا هعوز وهفضل بحبك انتي بس وعايزك تخليكي دايما فدماغك اني بحبك انتي وبس واول مرة فحياتي اعمل حاجة واحب اني اعملها عشان حد وانتي مش اي حد حرفيا غيرتي فحياتي كتير كنت عايز اغيره وكل اللي بعمله دلوقتي عشانك اولا مش عشاني اصلا وهفضل ادعي ربنا وهفضل علي قد وعدي لاني عمري مهلاقي اجمل واحلي منك واي حاجة عايزه تسأليني عليها هبقي موجود واي حاجة تطلبيها مني او حاجة ضايقتك فهعملهالك علطول ومتنسيش اني بحبك ♥");
}

