
import type { Symptom, ChecklistItem } from './types';

export const HEALTH_TIPS: string[] = [
    "Stay hydrated by drinking plenty of water throughout the day.",
    "Eat a balanced diet rich in fruits, vegetables, lean proteins, and whole grains.",
    "Take your prenatal vitamins as prescribed by your doctor.",
    "Get regular, gentle exercise like walking or swimming.",
    "Aim for 7-9 hours of quality sleep per night.",
    "Listen to your body and rest when you feel tired.",
    "Practice pelvic floor exercises (Kegels) daily.",
    "Avoid raw fish, unpasteurized dairy, and deli meats.",
    "Limit caffeine intake to less than 200mg per day.",
    "Moisturize your belly to help with itchy skin.",
    "Wear comfortable, supportive shoes to help with back pain.",
    "Practice deep breathing exercises to manage stress.",
    "Elevate your feet to reduce swelling.",
    "Communicate openly with your partner and support system.",
    "Keep a journal to track your thoughts and feelings.",
    "Educate yourself about labor and delivery options.",
    "Pack your hospital bag a few weeks before your due date.",
    "Avoid heavy lifting and strenuous activities.",
    "Snack on healthy foods like nuts and yogurt between meals.",
    "Attend all your antenatal appointments.",
    "Ask your doctor any questions you have, no matter how small.",
    "Sleep on your left side to improve blood flow to the baby.",
    "Wear a supportive maternity bra.",
    "Avoid smoking and secondhand smoke.",
    "Do not consume alcohol during pregnancy.",
    "Wash your hands frequently to avoid infections.",
    "Read to your baby; they can hear you!",
    "Plan for your postpartum recovery period.",
    "Learn the signs of preterm labor.",
    "Track your baby's movements daily in the third trimester.",
    "Eat small, frequent meals to combat nausea.",
    "Ginger tea or candies can help with morning sickness.",
    "Stay cool and avoid overheating.",
    "Use a pregnancy pillow for better sleep comfort.",
    "Practice good posture to alleviate back strain.",
    "Join a prenatal yoga or fitness class.",
    "Discuss your birth plan with your healthcare provider.",
    "Limit your exposure to harsh cleaning chemicals.",
    "Eat iron-rich foods like spinach and red meat to prevent anemia.",
    "Calcium is crucial; include dairy or fortified alternatives in your diet.",
    "Folic acid is vital, especially in the first trimester.",
    "Don't be afraid to ask for help when you need it.",
    "Celebrate the small milestones of your pregnancy journey.",
    "Take a childbirth education class with your partner.",
    "Set up the nursery ahead of time to reduce last-minute stress.",
    "Choose a pediatrician for your baby before delivery.",
    "Install the car seat correctly and have it inspected.",
    "Plan your maternity leave and finances.",
    "Enjoy this special time and connect with your growing baby.",
    "Massage can be a great way to relieve aches and pains."
];

export const FIRST_AID_SYMPTOMS: Symptom[] = [
    {
        name: "Morning Sickness",
        suggestions: [
            "Eat small, frequent meals throughout the day.",
            "Avoid an empty stomach; keep crackers by your bed.",
            "Try ginger in tea, candies, or ale.",
            "Sip on clear, cold liquids.",
            "Avoid spicy, greasy, or strong-smelling foods.",
            "Get plenty of fresh air."
        ]
    },
    {
        name: "Back Pain",
        suggestions: [
            "Practice good posture; stand up straight.",
            "Wear low-heeled, supportive shoes.",
            "Avoid heavy lifting.",
            "Sleep on your side with a pillow between your knees.",
            "Apply a warm compress or take a warm bath.",
            "Consider a maternity support belt."
        ]
    },
    {
        name: "Heartburn",
        suggestions: [
            "Eat small, frequent meals.",
            "Avoid spicy, acidic, and fried foods.",
            "Don't lie down immediately after eating.",
            "Keep your head elevated with extra pillows when you sleep.",
            "Drink liquids between meals, not with them.",
            "Ask your doctor about safe antacids."
        ]
    },
    {
        name: "Swollen Feet & Ankles",
        suggestions: [
            "Elevate your feet whenever possible.",
            "Avoid standing for long periods.",
            "Wear comfortable, non-restrictive shoes.",
            "Drink plenty of water to reduce water retention.",
            "Sleep on your left side.",
            "Do gentle foot exercises, like rotating your ankles."
        ]
    },
    {
        name: "Fatigue",
        suggestions: [
            "Listen to your body and rest when you need to.",
            "Take short naps during the day if possible.",
            "Go to bed a little earlier than usual.",
            "Eat a balanced diet to keep energy levels stable.",
            "Ask for help with chores and other tasks.",
            "Gentle exercise can sometimes boost energy levels."
        ]
    },
];

export const HOSPITAL_BAG_CHECKLIST: Omit<ChecklistItem, 'checked'>[] = [
    { id: 1, text: "Photo ID, insurance card, and hospital paperwork" },
    { id: 2, text: "Your birth plan, if you have one" },
    { id: 3, text: "A comfortable robe or dressing gown" },
    { id: 4, text: "Slippers and socks" },
    { id: 5, text: "A comfortable nightgown or pajamas (front-opening for breastfeeding)" },
    { id: 6, text: "Going-home outfit (loose and comfortable)" },
    { id: 7, text: "Toiletries: toothbrush, toothpaste, hairbrush, deodorant, etc." },
    { id: 8, text: "Lip balm (hospital air can be dry)" },
    { id: 9, text: "Maternity pads" },
    { id: 10, text: "Nursing bras and breast pads" },
    { id: 11, text: "Nipple cream" },
    { id: 12, text: "Phone and a long charging cable" },
    { id: 13, text: "Snacks and drinks for you and your partner" },
    { id: 14, text: "Outfits for the baby to wear in the hospital" },
    { id: 15, text: "A going-home outfit for the baby" },
    { id: 16, text: "Baby blanket" },
    { id: 17, text: "Installed infant car seat" },
    { id: 18, text: "Anything to help you relax (book, music, etc.)" }
];
