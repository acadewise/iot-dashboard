document.addEventListener('DOMContentLoaded', function() {
    let deviceCount = 127;
    setInterval(() => {
        deviceCount = 127 + Math.floor(Math.random() * 5);
        document.getElementById('deviceCount').textContent = deviceCount;
    }, 5000);

    let temp = 22;
    setInterval(() => {
        temp = 22 + (Math.random() * 2 - 1).toFixed(1);
        document.getElementById('tempReading').textContent = temp + '°C';
    }, 3000);

    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('on')) {
                this.classList.remove('on');
                this.classList.add('off');
                this.textContent = 'OFF';
            } else {
                this.classList.remove('off');
                this.classList.add('on');
                this.textContent = 'ON';
            }
        });
    });

    document.querySelectorAll('.brightness-slider').forEach(slider => {
        slider.addEventListener('input', function() {
            const value = this.value;
            const valueDisplay = this.nextElementSibling;
            valueDisplay.textContent = value + '%';
        });
    });

    document.querySelectorAll('.view-feed-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Opening camera feed...');
        });
    });
});
