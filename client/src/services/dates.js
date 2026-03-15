const formatTime = (time) => {
    if (!time) return ""; 
    
    let hours = parseInt(time.split(':')[0]);
    let minutes = time.split(':')[1];
    let ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12 || 12; 
    return hours + ':' + minutes + ' ' + ampm;
}

const formatRemainingTime = (eventDate) => {
    if (!eventDate) return ""; 
    
    const now = new Date().getTime();
    const eventTime = new Date(eventDate).getTime();
    const diff = eventTime - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (diff < 0) return "Event Passed";
    return `${days} days, ${hours} hours remaining`;
}

const formatNegativeTimeRemaining = (remaining, id) => {
    if (remaining === "Event Passed") {
        const element = document.getElementById(`remaining-${id}`);
        if (element) element.style.color = 'red';
    }
}

export default {
    formatTime,
    formatRemainingTime,
    formatNegativeTimeRemaining
}