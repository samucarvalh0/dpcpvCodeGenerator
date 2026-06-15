let qr;
function f(file) {
    return new Promise(r => { if (!file) return r(null); const fr = new FileReader(); fr.onload = e => r(e.target.result); fr.readAsDataURL(file); });
}
async function generateQR() {

    const t = document.getElementById('data').value;

    if (!t) {
        alert('Digite um texto');
        return;
    }

    const density =
        parseInt(
            document.getElementById('density').value
        );

    const logo =
        await f(
            document.getElementById('logo').files[0]
        );

    document.getElementById('preview').innerHTML = '';

    let typeNumber = 0;
    let correction = 'L';

    switch (density) {

        case 1:
            correction = 'L';
            break;

        case 2:
            correction = 'M';
            break;

        case 3:
            correction = 'Q';
            break;

        default:
            correction = 'M';
    }

    qr = new QRCodeStyling({

        data: t,

        image: logo,

        qrOptions: {
            errorCorrectionLevel: correction
        },

        dotsOptions: {
            color:
                document.getElementById('dotColor').value,

            type:
                document.getElementById('dotType').value
        },

        backgroundOptions: {
            color:
                document.getElementById('bgColor').value
        },

        imageOptions: {
            margin: 10,
            imageSize: 0.22
        }
    });

    qr.append(
        document.getElementById('preview')
    );
}
function downloadPNG() {
    if (qr) qr.download({ name: 'digitalprintcpv-qr', extension: 'png' });
}
function downloadSVG() { if (qr) qr.download({ name: 'digitalprintcpv-qr', extension: 'svg' }); }