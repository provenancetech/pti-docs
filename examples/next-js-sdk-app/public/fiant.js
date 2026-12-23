const EXAMPLE_AUTH_TOKEN = "REPLACE_WITH_YOUR_EXAMPLE_AUTH_TOKEN"; // Demo only: match the backend EXAMPLE_AUTH_TOKEN env var. In production, send your logged-in user's access token instead.

window.fiantAsyncInit = function() {
    console.log("Initializing Fiant Global Config");
    Fiant.init({
        clientId: "00000000-0000-0000-0000-000000000000",
        generateTokenPath: "/api/generateToken",
        generateTokenOptions: {
            headers: async () => ({ Authorization: `Bearer ${EXAMPLE_AUTH_TOKEN}` })
        }
    });
}

function uuidv4() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function showPaymentForm(rootId) {
    Fiant.form({
        type: "FIAT_FUNDING",
        requestId: uuidv4(),
        userId: 'cf48a16e-4500-43eb-803c-6902737ddba6',
        amount: 100,
        parentElement: document.getElementById(rootId)
    })
}