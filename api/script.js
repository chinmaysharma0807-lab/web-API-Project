let permissionIcon = document.getElementById("permission-btn");
let permissionBtn = document.querySelector(".permission");
let alertBtn = document.querySelector(".send-alert");

alertBtn.addEventListener('click', function () {
    if (Notification.permission === 'default') {

        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showNotification();
            } else {
                alert('Notifications are Blocked');
            }
        });

    } 
    else if (Notification.permission === 'granted') {
        showNotification();
    }
    else {
        alert("Notifications are Blocked");
    }
});

function showNotification() {
    new Notification('Hey There!');
}

