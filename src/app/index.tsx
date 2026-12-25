import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Image, ImageBackground, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- ΟΡΙΣΜΟΣ ΔΕΔΟΜΕΝΩΝ ΓΙΑ ΚΑΘΕ ΧΡΗΣΤΗ ---
const PROFILES = {
  me: {
    fullName: 'ΓΕΩΡΓΙΟΣ ΣΑΚΕΛΛΑΡΟΠΟΥΛΟΣ',
    lastName: 'ΣΑΚΕΛΛΑΡΟΠΟΥΛΟΣ',
    firstName: 'ΓΕΩΡΓΙΟΣ',
    givenNameEn: 'GEORGIOS',
    surnameEn: 'SAKELLAROPOULOS',
    idNumber: 'AO714079', // <--- ΒΑΛΕ ΕΔΩ ΤΟΝ ΔΙΚΟ ΣΟΥ ΑΡΙΘΜΟ ΤΑΥΤΟΤΗΤΑΣ
    issueDate: '07/05/2024',
    birthDate: '25/02/2007',
    fatherName: 'ΑΛΕΞΙΟΣ',
    fatherNameEn: 'ALEXIOS',
    motherName: 'ΑΡΕΤΗ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-7489201-BXC-9084',
    photo: require('../../assets/myphoto.png'), // <--- ΒΑΛΕ ΕΔΩ ΤΟ PATH ΤΗΣ ΕΓΧΡΩΜΗΣ ΦΩΤΟΓΡΑΦΙΑΣ ΣΟΥ
  },
  friend: {
    fullName: 'ΑΛΜΠΑΝ ΣΕΡΙΦΑΙ',
    lastName: 'ΣΕΡΙΦΑΙ',
    firstName: 'ΑΛΜΠΑΝ',
    givenNameEn: 'ALΒAN',
    surnameEn: 'SERIFAÏ',
    idNumber: 'AP604273',
    issueDate: '14/09/2024',
    birthDate: '14/08/2007',
    fatherName: 'ΙΡΙΟΝ',
    fatherNameEn: 'IRION',
    motherName: 'ELDISA',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-1122334-KLP-5566',
    photo: require('../../assets/friendphoto.png'),
  },
  person3: {
    fullName: 'ΛΑΜΠΡΟΣ ΜΕΝΤΖΑΣ',
    lastName: 'ΜΕΝΤΖΑΣ',
    firstName: 'ΛΑΜΠΡΟΣ',
    givenNameEn: 'LAMPROS',
    surnameEn: 'MENTZAS',
    idNumber: 'A03449095', // <--- ΒΑΛΕ ΕΔΩ ΤΟΝ ΑΡΙΘΜΟ ΤΟΥ 3ΟΥ ΑΤΟΜΟΥ
    issueDate: '19/04/2024',
    birthDate: '13/01/2008',
    fatherName: 'ΔΗΜΗΤΡΙΟΣ',
    fatherNameEn: 'DIMITRIOS',
    motherName: 'ΙΩΑΝΝΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0003',
    photo: require('../../assets/person3photo.jpeg'), // <--- PATH ΓΙΑ ΤΗ 3Η ΦΩΤΟΓΡΑΦΙΑ
  },
  person4: {
    fullName: 'ΝΙΚΟΛΑΟΣ ΜΠΑΚΑΛΑΡΟΣ',
    lastName: 'ΜΠΑΚΑΛΑΡΟΣ',
    firstName: 'ΝΙΚΟΛΑΟΣ',
    givenNameEn: 'NICOLAS',
    surnameEn: 'BAKALAROS',
    idNumber: 'AP318592', // <--- ΒΑΛΕ ΕΔΩ ΤΟΝ ΑΡΙΘΜΟ ΤΟΥ 4ΟΥ ΑΤΟΜΟΥ
    issueDate: '19/04/2024',
    birthDate: '05/04/2008',
    fatherName: 'ΠΑΝΑΓΙΩΤΗΣ',
    fatherNameEn: 'PANAGIOTIS',
    motherName: 'ΜΑΡΙΝΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0004',
    photo: require('../../assets/person4photo.png'), // <--- PATH ΓΙΑ ΤΗ 4Η ΦΩΤΟΓΡΑΦΙΑ
  },
  person5: {
    fullName: 'ΒΑΣΙΛEIOΣ ΣΟΛΩΜΟΣ',
    lastName: 'ΣΟΛΩΜΟΣ',
    firstName: 'ΒΑΣΙΛEIOΣ',
    givenNameEn: 'VASILEIOS',
    surnameEn: 'SOLOMOS',
    idNumber: 'AP582910', // <--- ΒΑΛΕ ΕΔΩ ΤΟΝ ΑΡΙΘΜΟ ΤΟΥ 5ΟΥ ΑΤΟΜΟΥ
    issueDate: '22/08/2024',
    birthDate: '26/04/2008',
    fatherName: 'ΠΑΝΑΓΙΩΤΗΣ',
    fatherNameEn: 'PANAGIOTIS',
    motherName: 'ΔΙΟΝΥΣΙΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0005',
    photo: require('../../assets/person5photo.png'), // <--- PATH ΓΙΑ ΤΗ 5Η ΦΩΤΟΓΡΑΦΙΑ
  },
  person6: { 
    fullName: 'ΒΑΡΒΑΡΑ ΚΑΛΑΠΟΔΗ',
    lastName: 'ΚΑΛΑΠΟΔΗ',
    firstName: 'ΒΑΡΒΑΡΑ',
    givenNameEn: 'BARBARA',
    surnameEn: 'KALAPODI',
    idNumber: 'AP880550', // <--- ΒΑΛΕ ΕΔΩ ΤΟΝ ΑΡΙΘΜΟ ΤΟΥ 6ΟΥ ΑΤΟΜΟΥ
    issueDate: '22/08/2024',
    birthDate: '23/04/2008',
    fatherName: 'ΙΩΑΝΝΗΣ',
    fatherNameEn: 'IOANNIS',
    motherName: 'ΓΕΩΡΓΙΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0006',
    photo: require('../../assets/person6photo.jpeg'), // <--- PATH ΓΙΑ ΤΗ 6Η ΦΩΤΟΓΡΑΦΙΑ
  },
  person7: { 
    fullName: 'ΓΕΩΡΓΙΟΣ ΠΑΝΑΓΟΠΟΥΛΟΣ',
    lastName: 'ΠΑΝΑΓΟΠΟΥΛΟΣ',
    firstName: 'ΓΕΩΡΓΙΟΣ',
    givenNameEn: 'GEORGIOS',
    surnameEn: 'PANAGIOPOULOS',
    idNumber: 'AP730695', // <--- ΒΑΛΕ ΕΔΩ ΤΟΝ ΑΡΙΘΜΟ ΤΟΥ 7ΟΥ ΑΤΟΜΟΥ
    issueDate: '23/09/2024',
    birthDate: '03/06/2007',
    fatherName: 'ΜΑΡΙΟΣ',
    fatherNameEn: 'ΜΑΡΙΟΣ',
    motherName: 'ΘΕΟΔΩΡΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0007',
    photo: require('../../assets/person7photo.png'), // <--- PATH ΓΙΑ ΤΗ 7Η ΦΩΤΟΓΡΑΦΙΑ
  },
  person8: { // <--- 8Ο ΑΤΟΜΟ (PIN: 4444)
    fullName: 'ΔΗΜΗΤΡΙΟΣ ΜΠΟΥΡΔΑΝΙΩΤΗΣ',
    lastName: 'ΜΠΟΥΡΔΑΝΙΩΤΗΣ',
    firstName: 'ΔΗΜΗΤΡΙΟΣ',
    givenNameEn: 'DIMITRIOS',
    surnameEn: 'BOURDANIOTIS',
    idNumber: 'AP311762',
    issueDate: '23/09/2024',
    birthDate: '17/12/2007',
    fatherName: 'ΠΟΛΥΧΡΟΝΙΟΣ',
    fatherNameEn: 'POLYCHRONIOS',
    motherName: 'ΚΩΣΤΑΝΤΖΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0008',
    photo: require('../../assets/person8photo.jpeg'),
  },
  person9: { // <--- 9Ο ΑΤΟΜΟ (PIN: 9999)
    fullName: 'ΕΛΕΥΘΕΡΙΑ ΔΗΜΗΤΡΟΠΟΥΛΟΥ',
    lastName: 'ΔΗΜΗΤΡΟΠΟΥΛΟΥ',
    firstName: 'ΕΛΕΥΘΕΡΙΑ',
    givenNameEn: 'ELEFTHERIA',
    surnameEn: 'DIMITROPOULOU',
    idNumber: 'AO4896703',
    issueDate: '23/01/2024',
    birthDate: '11/05/2008',
    fatherName: 'ΑΘΑΝΑΣΙΟΣ',
    fatherNameEn: 'ATHANASIOS',
    motherName: 'ΑΓΓΕΛΙΚΗ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0009',
    photo: require('../../assets/person9photo.jpeg'),
  },
  person10: { // <--- 10Ο ΑΤΟΜΟ (PIN: 8888)
    fullName: 'ΝΙΚΟΛΑΟΣ ΚΕΤΣΟΓΙΑΝ',
    lastName: 'ΚΕΤΣΟΓΙΑΝ',
    firstName: 'ΝΙΚΟΛΑΟΣ',
    givenNameEn: 'NIKOLAOS',
    surnameEn: 'KETSOGΙΑΝ',
    idNumber: 'A04160414',
    issueDate: '22/04/2024',
    birthDate: '03/06/2008',
    fatherName: 'ΑΛΕΞΑΝΔΡΟΣ',
    fatherNameEn: 'ALEXANDROS',
    motherName: 'ΑΙΚΑΤΕΡΙΝΗ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0010',
    photo: require('../../assets/person10photo.jpeg'),
  },
  person11: { // <--- 11Ο ΑΤΟΜΟ (PIN: 3579)
    fullName: 'ΑΡΙΣΤΕΙΔΗΣ ΣΤΑΘΟΠΟΥΛΟΣ',
    lastName: 'ΣΤΑΘΟΠΟΥΛΟΣ',
    firstName: 'ΑΡΙΣΤΕΙΔΗΣ',
    givenNameEn: 'ARISTEIDIS',
    surnameEn: 'STATHOPOULOS',
    idNumber: 'A0711695',
    issueDate: '23/04/2024',
    birthDate: '03/01/2007',
    fatherName: 'ΠΑΝΑΓΙΩΤΗΣ',
    fatherNameEn: 'PANAGIOTIS',
    motherName: 'ΓΕΩΡΓΙΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0011',
    photo: require('../../assets/person11photo.jpeg'),
  },
  person12: { // <--- 12Ο ΑΤΟΜΟ (PIN: 2468)
    fullName: 'ΙΩΑΝΝΗΣ-ΧΡΗΣΤΟΣ ΜΑΥΡΟΥΛΗΣ',
    lastName: 'ΜΑΥΡΟΥΛΗΣ',
    firstName: 'ΙΩΑΝΝΗΣ-ΧΡΗΣΤΟΣ',
    givenNameEn: 'IOANNIS-CHRISTOS',
    surnameEn: 'MAVROULIS',
    idNumber: 'AO317294',
    issueDate: '09/03/2024',
    birthDate: '03/06/2008',
    fatherName: 'ΑΝΑΣΤΑΣΙΟΣ',
    fatherNameEn: 'ANASTASIOS',
    motherName: 'ΒΑΣΙΛΙΚΗ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0012',
    photo: require('../../assets/person12photo.jpeg'),
  },
  person13: { // <--- 13Ο ΑΤΟΜΟ (PIN: 1357)
    fullName: 'ΑΘΑΝΑΣΙΟΣ ΠΡΕΝΤΖΑΣ',
    lastName: 'ΠΡΕΝΤΖΑΣ',
    firstName: 'ΑΘΑΝΑΣΙΟΣ',
    givenNameEn: 'ATHANASIOS',
    surnameEn: 'PRENTZAS',
    idNumber: 'AO034944',
    issueDate: '23/09/2024',
    birthDate: '03/04/2008',
    fatherName: 'ΠΑΝΑΓΙΩΤΗΣ',
    fatherNameEn: 'PANAGIOTIS',
    motherName: 'ΚΩΝΣΤΑΝΤΙΝΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0013',
    photo: require('../../assets/person13photo.jpeg'),
  },
  person14: { // <--- 14Ο ΑΤΟΜΟ (PIN: 7531)
    fullName: 'ΠΑΝΑΓΙΩΤΗΣ ΤΟΥΜΠΑΝΙΔΗΣ',
    lastName: 'ΤΟΥΜΠΑΝΙΔΗΣ',
    firstName: 'ΠΑΝΑΓΙΩΤΗΣ',
    givenNameEn: 'PANAGIOTIS',
    surnameEn: 'TOUMPANIDIS',
    idNumber: 'AO034944',
    issueDate: '04/06/2024',
    birthDate: '24/03/2008',
    fatherName: 'ΓΕΩΡΓΙΟΣ',
    fatherNameEn: 'GEORGIOS',
    motherName: 'ΜΑΡΙΑ',
    birthPlace: 'ΠΑΤΡΑ ΑΧΑΪΑΣ',
    issuanceOffice: 'Υ.Δ.Ε.Ε. ΠΑΤΡΩΝ',
    docCode: 'GR-0000000-XXX-0014',
    photo: require('../../assets/person14photo.jpeg'),
  }
};

export default function Index() {
  const [screen, setScreen] = useState<'login' | 'pin' | 'wallet' | 'id_detail'>('login');
  const [pin, setPin] = useState('');
  const [showQR, setShowQR] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const [currentProfile, setCurrentProfile] = useState(PROFILES.me);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.06, duration: 2200, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 2200, useNativeDriver: true })
      ])
    ).start();
  }, []);

  const handlePinInput = (value: string) => {
    if (pin.length < 4) {
      const newPin = pin + value;
      setPin(newPin);

      if (newPin === '1234') { 
        setCurrentProfile(PROFILES.me);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '5678') { 
        setCurrentProfile(PROFILES.friend);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '1111') {  
        setCurrentProfile(PROFILES.person3);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '2222') {  
        setCurrentProfile(PROFILES.person4);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '3333') {  
        setCurrentProfile(PROFILES.person5);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '6767') {  
        setCurrentProfile(PROFILES.person6);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '7777') {  
        setCurrentProfile(PROFILES.person7);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '4444') {  // <--- PIN ΓΙΑ ΤΟ 8Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person8);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '9999') {  // <--- PIN ΓΙΑ ΤΟ 9Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person9);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '8888') {  // <--- PIN ΓΙΑ ΤΟ 10Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person10);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '3579') {  // <--- PIN ΓΙΑ ΤΟ 11Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person11);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '2468') {  // <--- PIN ΓΙΑ ΤΟ 12Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person12);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '1357') {  // <--- PIN ΓΙΑ ΤΟ 13Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person13);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin === '7531') {  // <--- PIN ΓΙΑ ΤΟ 14Ο ΑΤΟΜΟ
        setCurrentProfile(PROFILES.person14);
        setTimeout(() => { setScreen('wallet'); setPin(''); }, 200);
      } else if (newPin.length === 4) {
        setTimeout(() => { Alert.alert('Σφάλμα', 'Λανθασμένος κωδικός PIN'); setPin(''); }, 200);
      }
    }
  };

  // --- 1. LOGIN SCREEN ---
  if (screen === 'login') {
    return (
      <ImageBackground source={require('../../assets/background.jpg')} style={styles.loginContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0052B4" translucent={false} />
        <View style={styles.loginLogoSection}>
          <Animated.View style={[styles.circlePulse, { transform: [{ scale: scaleAnim }] }]}>
            <Text style={styles.loginLogoText}>gov.gr</Text>
            <Text style={styles.loginLogoSubtext}>wallet</Text>
          </Animated.View>
        </View>
        <View style={styles.loginButtonSection}>
          <TouchableOpacity style={styles.btnTaxis} onPress={() => setScreen('pin')}>
            <Text style={styles.btnTaxisText}>Σύνδεση με κωδικούς TaxisNet</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOutline}>
            <Text style={styles.btnOutlineText}>🔳  Έλεγχος Εγγράφου</Text>
          </TouchableOpacity>
          <View style={styles.loginDividerRow}>
            <View style={styles.loginLine} />
            <Text style={styles.loginDividerText}>Non Greek residents</Text>
            <View style={styles.loginLine} />
          </View>
          <TouchableOpacity style={styles.btnOutline}>
            <Text style={styles.btnOutlineText}>Event Tickets</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.loginFooter}>
          <Text style={styles.loginFooterText}>🏛️ gov</Text>
          <Text style={styles.loginFooterCyanText}>gr</Text>
        </View>
      </ImageBackground>
    );
  }

  // --- 2. PIN SCREEN ---
  if (screen === 'pin') {
    return (
      <SafeAreaView style={styles.pinContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0052B4" translucent={false} />
        <Text style={styles.pinTitle}>Εισάγετε κωδικό PIN</Text>
        <View style={styles.dotsRow}>
          {[1, 2, 3, 4].map((_, i) => (
            <View key={i} style={[styles.dot, pin.length > i && styles.dotFilled]} />
          ))}
        </View>
        <View style={styles.numPad}>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⬅️'].map((num, i) => (
            <TouchableOpacity key={i} style={styles.numButton} onPress={() => {
              if (num === 'C') setPin(''); 
              else if (num === '⬅️') setPin(pin.slice(0, -1)); 
              else handlePinInput(num);
            }}>
              <Text style={styles.numText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    );
  }

  // --- 3. WALLET SCREEN ---
  if (screen === 'wallet') {
    return (
      <SafeAreaView style={styles.walletContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0052B4" translucent={false} />
        <View style={styles.walletHeader}>
          <TouchableOpacity style={styles.mailCircle}><Text style={styles.walletHeaderIcon}>✉️</Text></TouchableOpacity>
          <View style={styles.walletHeaderLogo}>
            <Text style={styles.wLogoMain}>gov.gr</Text>
            <Text style={styles.wLogoSub}>wallet</Text>
          </View>
          <TouchableOpacity style={styles.walletAddBtn}><Text style={styles.walletAddBtnText}>+</Text></TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.walletContent}>
          <Text style={styles.welcomeText}>Καλωσόρισες,</Text>
          <Text style={styles.userName}>{currentProfile.fullName}</Text>
          <TouchableOpacity style={styles.walletCardId} onPress={() => setScreen('id_detail')}>
            <View style={styles.cardTopRow}>
              <Text style={styles.cardMainTitleId}>Δελτίο Ταυτότητας</Text>
              <View style={styles.miniPlusId}><Text style={styles.miniPlusTextId}>+</Text></View>
            </View>
            <View style={styles.cardBottomRow}>
              <Text style={styles.cardPlaceholdersId}>--  ------  ----</Text>
              <Text style={styles.cardLabelId}>Ημ. Έκδοσης</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.walletCardLicense}>
            <View style={styles.cardTopRow}>
              <Text style={styles.cardMainTitleLicense}>Άδεια Οδήγησης</Text>
              <View style={styles.miniPlusLicense}><Text style={styles.miniPlusTextLicense}>+</Text></View>
            </View>
            <View style={styles.cardBottomRow}>
              <Text style={styles.cardPlaceholdersLicense}>---------  -------</Text>
              <Text style={styles.cardLabelLicense}>Ισχύει μέχρι:</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // --- 4. ID DETAIL SCREEN ---
  return (
    <View style={styles.detailContainer}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />

      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={() => { setScreen('wallet'); setShowQR(false); }} style={{ paddingHorizontal: 6 }}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.detailHeaderTitle}>Δελτίο Ταυτότητας</Text>
        <TouchableOpacity><Text style={styles.moreOptions}>⋮</Text></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} style={{ flex: 1 }}>

        <View style={styles.photoContainerGradient}>
          <View style={styles.numberSideBox}>
            <Text style={styles.idNumberLabel}>Αριθμός ταυτότητας:</Text>
            <Text style={styles.idNumberValue}>{currentProfile.idNumber}</Text>
            <Text style={[styles.idNumberLabel, { marginTop: 12 }]}>Ημ. Έκδοσης:</Text>
            <Text style={[styles.idNumberValue, { fontSize: 20, fontWeight: '500', marginTop: 2 }]}>{currentProfile.issueDate}</Text>
          </View>
        </View>

        <View style={styles.photoWrapperAbsolute}>
          <Image source={currentProfile.photo} style={styles.idPhotoLive} />
        </View>

        <View style={styles.mainDarkSection}>

          <View style={styles.watermarkContainer}>
            <Image 
              source={require('../../assets/greek_government_logo.png')} 
              style={styles.watermarkImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.actionGrid}>
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.actionBtn}>
                <Image source={require('../../assets/wallet_icon.png')} style={styles.actionIconImage} />
                <Text style={styles.actionText}>Προσθήκη στο Wallet</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Image source={require('../../assets/copy_icon.png')} style={styles.actionIconImage} />
                <Text style={styles.actionText}>Αντίγραφο</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.actionBtn, showQR && styles.actionBtnActive]} onPress={() => setShowQR(!showQR)}>
                <Image source={require('../../assets/qrcode.jpeg')} style={styles.miniQrIcon} />
                <Text style={styles.actionText}>Προβολή QR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Image source={require('../../assets/scan_icon.png')} style={styles.actionIconImage} />
                <Text style={styles.actionText}>Quick Scan</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.idDetailsBlock}>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΕΠΩΝΥΜΟ</Text><Text style={styles.fieldValue}>{currentProfile.lastName}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>SURNAME</Text><Text style={styles.fieldValue}>{currentProfile.surnameEn}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΟΝΟΜΑ</Text><Text style={styles.fieldValue}>{currentProfile.firstName}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>GIVEN NAME</Text><Text style={styles.fieldValue}>{currentProfile.givenNameEn}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΟΝΟΜΑ ΠΑΤΕΡΑ</Text><Text style={styles.fieldValue}>{currentProfile.fatherName}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>FATHER'S NAME</Text><Text style={styles.fieldValue}>{currentProfile.fatherNameEn}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΟΝΟΜΑ ΜΗΤΕΡΑΣ (MOTHER'S NAME)</Text><Text style={styles.fieldValue}>{currentProfile.motherName}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΗΜ. ΓΕΝΝΗΣΗΣ (DATE OF BIRTH)</Text><Text style={styles.fieldValue}>{currentProfile.birthDate}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΤΟΠΟΣ ΓΕΝΝΗΣΗΣ / PLACE OF BIRTH</Text><Text style={styles.fieldValue}>{currentProfile.birthPlace}</Text></View>
            <View style={styles.detailField}><Text style={styles.fieldLabel}>ΑΡΧΗ ΕΚΔΟΣΗΣ / ISSUANCE OFFICE</Text><Text style={styles.fieldValue}>{currentProfile.issuanceOffice}</Text></View>

            {showQR && (
              <View style={styles.detailQrSection}>
                <View style={styles.realQrFrame}>
                  <Image source={require('../../assets/qrcode.jpeg')} style={{ width: 180, height: 180 }} />
                </View>
                <Text style={styles.detailQrSubtext}>Κωδικός μιας χρήσης για έλεγχο ταυτότητας</Text>
              </View>
            )}

            <View style={styles.footerDocs}>
              <Text style={styles.docCodeText}>Κωδικός εγγράφου: {currentProfile.docCode}</Text>
              <Text style={styles.travelWarningText}>Δεν αποτελεί διεθνές ταξιδιωτικό έγγραφο</Text>
              <Text style={styles.travelWarningText}>Not an international travel document</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

const GOV_FONT = Platform.OS === 'ios' ? 'System' : 'sans-serif';

const styles = StyleSheet.create({
  loginContainer: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 60 },
  loginLogoSection: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  circlePulse: { width: 210, height: 210, borderRadius: 105, borderWidth: 2, borderColor: '#00D2FF', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 82, 180, 0.25)' },
  loginLogoText: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 42, fontWeight: 'bold' },
  loginLogoSubtext: { fontFamily: GOV_FONT, color: '#00D2FF', fontSize: 22, fontWeight: '600', marginTop: -3 },
  loginButtonSection: { width: '100%', marginBottom: 30 },
  btnTaxis: { backgroundColor: '#00D2FF', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginBottom: 14 },
  btnTaxisText: { fontFamily: GOV_FONT, color: '#0052B4', fontSize: 16, fontWeight: '700' },
  btnOutline: { backgroundColor: 'transparent', paddingVertical: 16, borderRadius: 12, alignItems: 'center', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.4)', marginBottom: 14 },
  btnOutlineText: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 15, fontWeight: '600' },
  loginDividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 15 },
  loginLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
  loginDividerText: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.6)', paddingHorizontal: 10, fontSize: 13 },
  loginFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingBottom: 25 },
  loginFooterText: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.5)', fontSize: 14, fontWeight: 'bold' },
  loginFooterCyanText: { fontFamily: GOV_FONT, color: '#00D2FF', fontSize: 14, fontWeight: 'bold' },

  pinContainer: { flex: 1, backgroundColor: '#0052B4', alignItems: 'center', justifyContent: 'center' },
  pinTitle: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 20, fontWeight: '600', marginBottom: 30 },
  dotsRow: { flexDirection: 'row', marginBottom: 50 },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: '#FFF', marginHorizontal: 12 },
  dotFilled: { backgroundColor: '#00D2FF', borderColor: '#00D2FF' },
  numPad: { flexDirection: 'row', flexWrap: 'wrap', width: 280, justifyContent: 'center' },
  numButton: { width: 75, height: 75, justifyContent: 'center', alignItems: 'center', margin: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 37.5 },
  numText: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 24, fontWeight: '600' },

  walletContainer: { flex: 1, backgroundColor: '#0052B4' },
  walletHeader: { height: 60, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 10 },
  mailCircle: { backgroundColor: '#FFF', width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
  walletHeaderIcon: { fontFamily: GOV_FONT, color: '#0052B4', fontSize: 16 },
  walletHeaderLogo: { alignItems: 'center' },
  wLogoMain: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  wLogoSub: { fontFamily: GOV_FONT, color: '#00D2FF', fontSize: 13, marginTop: -3, fontWeight: '600' },
  walletAddBtn: { backgroundColor: '#00D2FF', width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
  walletAddBtnText: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  walletContent: { padding: 24 },
  welcomeText: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 18, fontWeight: '400' },
  userName: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 26, fontWeight: 'bold', marginBottom: 30, marginTop: 4 },

  walletCardId: { backgroundColor: '#80E8FF', borderRadius: 16, padding: 20, height: 175, justifyContent: 'space-between', marginBottom: 20 },
  cardMainTitleId: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  miniPlusId: { backgroundColor: '#FFF', width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  miniPlusTextId: { fontFamily: GOV_FONT, color: '#00D2FF', fontSize: 26, fontWeight: 'bold' },
  cardPlaceholdersId: { fontFamily: GOV_FONT, color: '#00469B', fontSize: 28, fontWeight: 'bold', letterSpacing: 2, marginBottom: 4 },
  cardLabelId: { fontFamily: GOV_FONT, color: 'rgba(0, 70, 155, 0.5)', fontSize: 11, fontWeight: '600' },
  walletCardLicense: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, height: 175, justifyContent: 'space-between', marginBottom: 20 },
  cardMainTitleLicense: { fontFamily: GOV_FONT, color: '#80E8FF', fontSize: 22, fontWeight: 'bold' },
  miniPlusLicense: { backgroundColor: '#00D2FF', width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  miniPlusTextLicense: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 26, fontWeight: 'bold' },
  cardPlaceholdersLicense: { fontFamily: GOV_FONT, color: '#00469B', fontSize: 28, fontWeight: 'bold', letterSpacing: 2, marginBottom: 4 },
  cardLabelLicense: { fontFamily: GOV_FONT, color: 'rgba(0, 70, 155, 0.3)', fontSize: 11, fontWeight: '600' },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardBottomRow: { flexDirection: 'column' },

  detailContainer: { flex: 1, backgroundColor: '#0b0197' },

  watermarkContainer: {
    position: 'absolute',
    top: 140, 
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0,
    pointerEvents: 'none',
  },
  watermarkImage: {
    width: '85%',
    height: '85%',
    opacity: 0.14,
    tintColor: '#FFFFFF',
  },

  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#0077ff',
    zIndex: 5,
    ...Platform.select({
      ios: {
        paddingTop: 44, 
        paddingBottom: 12,
      },
      android: {
        paddingTop: StatusBar.currentHeight + 12,
        paddingBottom: 12,
      },
    }),
  },
  backArrow: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 34, fontWeight: '300', marginTop: -4 },
  detailHeaderTitle: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  moreOptions: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 24, fontWeight: 'bold' },

  photoContainerGradient: { backgroundColor: '#0077ff', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 20, paddingTop: 15, height: 140, width: '100%', zIndex: 2 },
  numberSideBox: { flex: 1, justifyContent: 'flex-start' },

  photoWrapperAbsolute: { position: 'absolute', right: 20, top: 85, zIndex: 99, elevation: 99 },
  idPhotoLive: { width: 115, height: 150, borderRadius: 12 },

  idNumberLabel: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: '400' },
  idNumberValue: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 27, fontWeight: 'bold', marginTop: 2 },

  mainDarkSection: { backgroundColor: '#0b0197', paddingTop: 110, zIndex: 1, position: 'relative' },

  actionGrid: { paddingHorizontal: 16, paddingBottom: 15, zIndex: 2 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  actionBtn: { backgroundColor: '#FFFFFF', borderRadius: 10, width: '48%', flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 12, borderWidth: 1, borderColor: '#EAEAEA' },
  actionBtnActive: { borderColor: '#0077ff', backgroundColor: '#F0FAFF' },
  actionIconImage: { width: 20, height: 20, marginRight: 8, resizeMode: 'contain' },
  miniQrIcon: { width: 20, height: 20, marginRight: 8, borderRadius: 4 },
  actionText: { fontFamily: GOV_FONT, color: '#1A1A1A', fontSize: 13, fontWeight: 'bold', flexShrink: 1 },

  idDetailsBlock: { paddingHorizontal: 20, paddingTop: 10, zIndex: 2 },
  detailField: { marginBottom: 16, borderBottomWidth: 0.8, borderBottomColor: 'rgba(255, 255, 255, 0.25)', paddingBottom: 10 },
  fieldLabel: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.65)', fontSize: 12, fontWeight: '400', letterSpacing: 0.5 },
  fieldValue: { fontFamily: GOV_FONT, color: '#FFF', fontSize: 25, fontWeight: '400', marginTop: 4, letterSpacing: 0.2 },

  detailQrSection: { alignItems: 'center', marginTop: 25, paddingVertical: 15, width: '100%' },
  realQrFrame: { backgroundColor: '#FFF', padding: 12, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
  detailQrSubtext: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 12, fontWeight: '500', textAlign: 'center' },

  footerDocs: { marginTop: 25, marginBottom: 20, alignItems: 'center' },
  docCodeText: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 8 },
  travelWarningText: { fontFamily: GOV_FONT, color: 'rgba(255,255,255,0.35)', fontSize: 11, textAlign: 'center', lineHeight: 16 }
});