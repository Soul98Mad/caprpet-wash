// تحديد سعر السجادة الواحدة
const pricePerCarpet = 50; 

// دالة لحساب السعر وتحديثه على الشاشة فوراً
function calculatePrice() {
    const count = document.getElementById('carpetCount').value;
    const total = count * pricePerCarpet;
    document.getElementById('totalPrice').innerText = total;
}

document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const count = document.getElementById('carpetCount').value;
    const phone = document.getElementById('phone').value;
    const total = count * pricePerCarpet; // حساب الإجمالي للرسالة
    
    // رقم هاتفك (تأكد من كتابة رقمك هنا بصيغة 972)
    const myPhoneNumber = "972547800668"; 

    // تجهيز نص الرسالة مع السعر
    const message = `طلب غسيل سجاد جديد:%0A` + 
                    `الاسم: ${name}%0A` + 
                    `عدد السجاد: ${count}%0A` + 
                    `السعر المتوقع: ${total} شيكل%0A` +
                    `رقم العميل: ${phone}`;

    const whatsappUrl = `https://wa.me/${myPhoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = "تم تجهيز الطلب والسعر، جاري فتح واتساب...";
});