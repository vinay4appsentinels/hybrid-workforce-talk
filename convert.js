const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx.js');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'AppSentinels';
    pptx.title = 'The Hybrid Workforce: Managing Teams of Humans and AI Agents';
    pptx.subject = 'Expert Talk - Case Study';

    const slidesDir = '/home/vinay/workspace/hybrid work force/slides';

    const slideFiles = [
        'slide01-title.html',
        'slide02-shift.html',
        'slide03-tool-vs-coworker.html',
        'slide04-how-ai-used.html',
        'slide05-where-headed.html',
        'slide06-agentic-sdlc.html',
        'slide07-setup.html',
        'slide08-section2-intro.html',
        'slide09-old-assumptions.html',
        'slide10-challenge1.html',
        'slide11-challenge2.html',
        'slide12-challenge3.html',
        'slide13-choice.html',
        'slide14-section3-intro.html',
        'slide15-principle1.html',
        'slide16-principle2.html',
        'slide17-principle3.html',
        'slide18-principle4.html',
        'slide19-closing.html'
    ];

    for (let i = 0; i < slideFiles.length; i++) {
        const htmlFile = path.join(slidesDir, slideFiles[i]);
        console.log(`Processing slide ${i + 1}/${slideFiles.length}: ${slideFiles[i]}`);

        try {
            await html2pptx(htmlFile, pptx);
        } catch (error) {
            console.error(`Error processing ${slideFiles[i]}:`, error.message);
            throw error;
        }
    }

    const outputPath = '/home/vinay/workspace/hybrid work force/hybrid-workforce.pptx';
    await pptx.writeFile({ fileName: outputPath });
    console.log(`\nPresentation created: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Failed to create presentation:', err);
    process.exit(1);
});
