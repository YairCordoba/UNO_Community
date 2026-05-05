async function fetchData() {
    // Fetch de Node.js (JavaScript)
    try {
        const jsRes = await fetch('http://localhost:5000/');
        const jsData = await jsRes.json();
        const jsMsgElement = document.getElementById('js-msg');
        if (jsMsgElement) {
            jsMsgElement.textContent = jsData.message;
            jsMsgElement.className = 'msg';
        }
    } catch (err) {
        console.error('Error Node.js:', err);
    }

    // Fetch de Python (Flask)
    try {
        const pyRes = await fetch('http://localhost:8000/');
        const pyData = await pyRes.json();
        const pyMsgElement = document.getElementById('python-msg');
        if (pyMsgElement) {
            pyMsgElement.textContent = pyData.message;
            pyMsgElement.className = 'msg';
        }
    } catch (err) {
        console.error('Error Python:', err);
    }
}

document.addEventListener('DOMContentLoaded', fetchData);
