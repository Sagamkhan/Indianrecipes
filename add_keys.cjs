const fs = require('fs');
const content = fs.readFileSync('src/i18n/translations.js', 'utf8');

// The English section closes with '  },' at line 218
// We want to insert the review keys right after that line, before '// 2. Hinglish'

// Find the position of '  },' that closes the en section
// Look for the pattern: '    },' followed by a blank line and '// 2. Hinglish'
const lines = content.split('\n');
let insertAfter = -1;
for (let i = 0; i < lines.length - 1; i++) {
  if (lines[i].trim() === '}' && lines[i+1] && lines[i+1].trim() === '// 2. Hinglish') {
    insertAfter = i; // insert after this line
    break;
  }
}

if (insertAfter === -1) {
  console.log('Could not find insert position. Last few lines:');
  console.log(lines.slice(-3).join('\n'));
  process.exit(1);
}

const insertion = [
  '    // Review & Rating form (English)',
  '    reviewHeadline: "Did you make this? Rate it"',
  '    rating1Label: "1★ Needs Work"',
  '    rating2Label: "2★ Okay"',
  '    rating3Label: "3★ Good"',
  '    rating4Label: "4★ Very Tasty!"',
  '    rating5Label: "5★ Restaurant Style!"',
  '    validationNameComment: "Please fill in your name and review"',
  '    validationRequired: ""',
  '    reviewPostedSuccess: "Review submitted successfully!"',
  '    reviewPostedDescription: "Your feedback will appear after moderation."',
  '    reviewSubmitError: "Error submitting review"',
  '    reviewSubmitErrorDetails: ""',
  '    underThresholdMsg: "Be among the first to try this recipe and share your feedback below."',
  '    // Review form field labels (English)',
  '    nameField: "Your Name *"',
  '    namePlaceholder: "e.g., Priya Sharma"',
  '    commentField: "Review Comment *"',
  '    commentPlaceholder: "How was the taste? Was the cooking mode timer helpful? Did your family like it?"',
  '    kitchenTipLabel: "Optional Kitchen Tip / Secret Twist"',
  '    submitButton: "Post Review →"',
  '    moderationNotice: "All reviews are moderated before publishing to ensure genuine feedback from home cooks."',
  '    // Hindi translations of review keys',
  '    hrating1Label: "1★ काम गर्इल b"',
  '    hrating2Label: "2★ ठीकै"',
  '    hrating3Label: "3★ Achhi"',
  '    hrating4Label: "4★ Very Tasty!"',
  '    hrating5Label: "5★ Restaurant Style!"',
  '    hnameField: "आपका नाम *"',
  '    hnamePlaceholder: "जैसे, प्रिया शर्मा"',
  '    hcommentField: " समीक्षा टिप्पणी *"',
  '    hcommentPlaceholder: "स्वाद कैसा थ? पकाने का टाइमर मददगार थ? क्या परिवार ने पसंद किया?",',
  '    hkitchenTipLabel: "वैकल्पिक रसोई युक्ति / गुप्त बदलाव"',
  '    hsubmitButton: "समीक्षा पोस्ट करें →"',
  '    hmoderationNotice: "सभी समीक्षाएं प्रकाशित करने से पहले मॉडरेट की जाती हैं ताकि घर के शेफ से असली feedback मिल सके।"',
  '    hunderThresholdMsg: "इस रेसिपी को आज़माएं और अपनी प्रतिक्रिया नीचे साझा करें।"',
].join('\n');

const newContent = content.slice(0, insertAfter + 1) + '\n' + insertion + '\n' + content.slice(insertAfter + 1);
fs.writeFileSync('src/i18n/translations.js', newContent);
console.log('Done! Review i18n keys added. Position was', insertAfter + 1);
