// Multi-language support for Growth Coach
const translations = {
    en: {
        // Index page
        welcomeText: "Welcome to Growth Coach",
        descText: "Direct connection between Teachers and Schools - No more repeated school visits for jobs!",
        selectUserText: "Select Your Role",
        teacherText: "Teacher",
        teacherDescText: "Create profile, upload resume, find jobs",
        schoolText: "School / Principal",
        schoolDescText: "Post jobs, search teachers, view resumes",
        quickLinksText: "Quick Actions",
        teacherLoginText: "Teacher Login",
        schoolLoginText: "School Login",
        teacherRegText: "Teacher Registration",
        schoolRegText: "School Registration",

        // Login pages
        loginTitle: "Login",
        loginSubtitle: "Sign in to access your profile",
        emailLabel: "Email / Mobile Number",
        passwordLabel: "Password",
        rememberText: "Remember me",
        loginBtn: "Login",
        forgotLink: "Forgot Password?",
        noAccountText: "Don't have an account?",
        registerLink: "Register Now",
        backHomeText: "Back to Home",

        // Registration pages
        regTitle: "Registration",
        regSubtitle: "Create your profile",
        nameLabel: "Full Name",
        genderLabel: "Gender",
        maleText: "Male",
        femaleText: "Female",
        otherText: "Other",
        dobLabel: "Date of Birth",
        mobileLabel: "Mobile Number",
        schoolNameLabel: "School Name",
        schoolCodeLabel: "School Code / UDISE Code",
        schoolTypeLabel: "School Type",
        boardLabel: "Board / Affiliation",
        principalNameLabel: "Principal Name",
        contactPersonLabel: "Contact Person Name",
        designationLabel: "Designation",
        qualificationLabel: "Qualifications",
        registerBtn: "Register",
        submitBtn: "Submit",
        cancelBtn: "Cancel"
    },
    hi: {
        // Index page
        welcomeText: "ग्रोथ कोच में आपका स्वागत है",
        descText: "शिक्षकों और स्कूलों के बीच सीधा जुड़ाव - अब नौकरी के लिए बार-बार स्कूल जाने की जरूरत नहीं!",
        selectUserText: "अपनी भूमिका चुनें",
        teacherText: "शिक्षक",
        teacherDescText: "प्रोफाइल बनाएं, रिज्यूमे अपलोड करें, नौकरियां खोजें",
        schoolText: "स्कूल / प्रिंसिपल",
        schoolDescText: "नौकरियां पोस्ट करें, शिक्षकों को खोजें, रिज्यूमे देखें",
        quickLinksText: "त्वरित कार्य",
        teacherLoginText: "शिक्षक लॉगिन",
        schoolLoginText: "स्कूल लॉगिन",
        teacherRegText: "शिक्षक पंजीकरण",
        schoolRegText: "स्कूल पंजीकरण",

        // Login pages
        loginTitle: "लॉगिन करें",
        loginSubtitle: "अपने प्रोफाइल में प्रवेश करें",
        emailLabel: "ईमेल / मोबाइल नंबर",
        passwordLabel: "पासवर्ड",
        rememberText: "मुझे याद रखें",
        loginBtn: "लॉगिन करें",
        forgotLink: "पासवर्ड भूल गए?",
        noAccountText: "खाता नहीं है?",
        registerLink: "अभी पंजीकृत करें",
        backHomeText: "होम पर वापस जाएं",

        // Registration pages
        regTitle: "पंजीकरण",
        regSubtitle: "अपना प्रोफाइल बनाएं",
        nameLabel: "पूरा नाम",
        genderLabel: "लिंग",
        maleText: "पुरुष",
        femaleText: "महिला",
        otherText: "अन्य",
        dobLabel: "जन्म तिथि",
        mobileLabel: "मोबाइल नंबर",
        schoolNameLabel: "स्कूल का नाम",
        schoolCodeLabel: "स्कूल कोड / UDISE कोड",
        schoolTypeLabel: "स्कूल का प्रकार",
        boardLabel: "बोर्ड / संबद्धता",
        principalNameLabel: "प्रिंसिपल का नाम",
        contactPersonLabel: "संपर्क व्यक्ति का नाम",
        designationLabel: "पद",
        qualificationLabel: "योग्यताएं",
        registerBtn: "पंजीकृत करें",
        submitBtn: "जमा करें",
        cancelBtn: "रद्द करें"
    }
};

let currentLanguage = localStorage.getItem('language') || 'en';

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    localStorage.setItem('language', currentLanguage);
    updatePageLanguage();
    updateLangButton();
}

function updateLangButton() {
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        langBtn.textContent = currentLanguage === 'en' ? 'हिंदी' : 'English';
    }
}

function updatePageLanguage() {
    const translationKeys = Object.keys(translations[currentLanguage]);

    translationKeys.forEach(key => {
        const value = translations[currentLanguage][key];
        const elements = document.querySelectorAll(`#${key}`);

        elements.forEach(element => {
            const tag = element.tagName.toLowerCase();

            if (tag === 'input' || tag === 'textarea') {
                const type = element.getAttribute('type');

                if (type === 'button' || type === 'submit') {
                    element.value = value;
                } else {
                    if (element.placeholder !== undefined) element.placeholder = value;
                }
            } else if (tag === 'img') {
                element.alt = value;
                if (element.title !== undefined) element.title = value;
            } else {
                element.textContent = value;
            }
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updatePageLanguage();
    updateLangButton();
});
