document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerText;

    // تغيير نص الزر أثناء الإرسال
    submitBtn.innerText = 'جاري الإرسال...';
    submitBtn.disabled = true;

    // استبدال SERVICE_ID و TEMPLATE_ID ببيانات حسابك في EmailJS
    const serviceID = 'service_pposl1x';
    const templateID = 'template_cygz379';

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            submitBtn.innerText = 'تم الإرسال بنجاح ✓';
            submitBtn.style.backgroundColor = '#10b981';
            
            // إعادة ضبط الاستمارة بعد 3 ثوانٍ
            setTimeout(() => {
                this.reset();
                submitBtn.innerText = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.disabled = false;
            }, 3000);
        }, (err) => {
            submitBtn.innerText = 'فشل الإرسال، أعد المحاولة';
            submitBtn.style.backgroundColor = '#ef4444';
            submitBtn.disabled = false;
            console.error('EmailJS Error:', err);
        });
});