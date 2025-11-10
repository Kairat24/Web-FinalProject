function updateDateTime() {
    const now = new Date();

    const dateOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const timeOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };

    const formattedDate = now.toLocaleDateString('en-US', dateOptions);
    const formattedTime = now.toLocaleTimeString('en-US', timeOptions);

    const elements = document.getElementsByClassName('datetime');
    for (let el of elements) {
        el.innerHTML = `<div class="date fw-bold">${formattedDate}</div>
                        <div class="time fs-4">${formattedTime}</div>`;
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();