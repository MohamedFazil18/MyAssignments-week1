function launchBrowser(browserName) {
    if (browserName === "Chrome") {
        console.log("Chrome Browser launched");

    } else {
        console.log("Launching" + browserName);

    }

}
function runTests(testType) {
    switch (testType) {
        case "Smoke":
            console.log(testType);

            break;
        case "Sanity":
            console.log(testType);

            break;
        case "Regression":
            console.log(testType);
            break;



        default:
            console.log("Smoke");

            break;
    }

}
launchBrowser("Chrome");
runTests("smoke");