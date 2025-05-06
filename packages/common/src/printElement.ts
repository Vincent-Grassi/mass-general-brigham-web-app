export const printElement = (ElementID: string) => {
    const printContents = document.getElementById(ElementID)?.innerHTML;
    if (printContents) {
        const new_window = window.open();
        if (new_window) {
            new_window.focus();
            const new_document = new_window.document;
            new_document.write(printContents);
            new_window.print();
            // new_window.close();
        }
    } else {
        console.log(`Couldn't find ${ElementID}`);
    }
};
