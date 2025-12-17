import React, {useState, useRef, useEffect} from 'react';
import *as ImagePicker from 'expo-image-picker';
import {View, Text, Modal, Alert, KeyboardAvoidingView, findNodeHandle, TextInput, Platform, ActivityIndicator, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const lightTheme = {
  background: "#F8F9FB",        // Softer & cleaner than F5F5F5
  surface: "#FFFFFF",           
  textPrimary: "#1A1D1F",       // Deeper, modern black
  textSecondary: "#6B7280",     // Soft gray
  border: "#E5E7EB",            // Modern border gray
  accent: "#3B82F6",            // Modern blue (Material 3 / iOS style)
  accentText: "#FFFFFF",
  ripple: "#E0E7FF",
  success: "#22C55E",
  warning: "#FACC15",
  error: "#EF4444",
  inputBackground: "#F3F4F6",   // Softest light gray
  divider: "#E5E7EB",
  cardShadow: "#00000025",      // Softer natural shadow
};
const darkTheme = {
  background: "#0D0E11",       // Deeper, more modern dark
  surface: "#1A1C1E",
  textPrimary: "#F3F4F6",      // Slightly softer white
  textSecondary: "#9CA3AF",
  border: "#2D2F33",           // Clean, subtle border
  accent: "#60A5FA",           // Softer blue; beautiful in dark mode
  accentText: "#0D0E11",       
  ripple: "#1E2530",
  success: "#4ADE80",
  warning: "#FACC15",
  error: "#F87171",
  inputBackground: "#24262A",  // Matches modern dark surfaces
  divider: "#2F3135",
  cardShadow: "#00000060",
};

type Employee = {
  id: number;
  name: string;
  age: number;
  position: "Front-end Developer" | "Backend Developer" | "Full Stack Developer" | "Mobile Developer" | "Software Engineer" | "QA Tester" | "DevOps Engineer" | "System Administrator"
  department: "IT-Department" | "Engineering Department"
  religion: string;
  birthday: string;
  employmentType: "Full-time" | "Part-time" | "Contract";
  level: "Junior" | "Mid" | "Senior";
  salary: number;
  contact: {
    phone: number;
    email: string;
  };
  address: {
    houseNumber: number;
    barangay: string;
    city: string;
    zipcode: number;
  };
  image?: any;
};

export default function AddingDynamic() {
  const scrollRef = useRef<ScrollView>(null);
  const modalScrollRef = useRef<ScrollView>(null);
  const modalUpdateRef = useRef<ScrollView>(null);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const theme = darkMode ? darkTheme : lightTheme;
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [newName, setNewName] = useState<string>("");
  const [errorNameMessage, setErrorNameMessage] = useState<string>("");

  const [newAge, setNewAge] = useState<string>("");
  
  const [newPosition, setNewPosition] = useState<Employee["position"]>("Front-end Developer")

  const [newDepartment, setNewDepartment] = useState<Employee["department"]>('IT-Department')

  const [newReligion, setNewReligion] = useState<string>("");

  const [newBirthday, setNewBirthday] = useState<string>("");

  const [newEmploymentType, setNewEmployementType] =useState<Employee["employmentType"]>("Contract")
  

  const [newLevel, setNewLevel] = useState<"Junior" | "Mid" | "Senior">("Junior")
  

  const [newSalary, setNewSalary] = useState<string>("");

  const [newPhone, setNewPhone] = useState<string>("");
  const [errorPhoneMessage, setErrorPhoneMessage] = useState<string>("");

  const [newEmail, setNewEmail] = useState<string>("");
  const [errorEmailMessage, setErrorEmailMessage] = useState<string>("");

  const [newHouseNumber, setNewHouseNumber] = useState<string>("");

  const [newBarangay, setNewBarangay] = useState<string>("");

  const [newCity, setNewCity] = useState<string>("");

  const [newZipcode, setNewZipcode] = useState<string>("");
  const [errorZipcodeMessage, setErrorZipcodeMessage] = useState<string>("");

  const [newImage, setNewImage] = useState<any>(null);

  const [addedEmployeeHistory, setAddedEmployeeHistory] = useState<Employee[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [seconds, setSeconds] = useState<number>(0);
  const [showEmployee, setShowEmployee] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);

  const [errorMessageGeneral, setErrorMessageGeneral] = useState<string>("");

  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);
  const [loadingHistory, setLoadingHistory] = useState<boolean>(false);
  const [secondsHistory, setSecondsHistory] = useState<number>(0);

  



 const formatBirthday = (text: string) => {
  // remove non-digits
  const digits = text.replace(/\D/g, "");

  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
};

const formatSalaryInput = (text: string) => {
  const digits = text.replace(/,/g, "").replace(/\D/g, "");

  if (!digits) return "";

  return Number(digits).toLocaleString("en-US");
};

const formatPhoneInput = (text: string) => {
  // digits only
  const digits = text.replace(/\D/g, "");

  // force starting with 09
  if (!digits.startsWith("09")) {
    return "09";
  }

  return digits.slice(0, 11); // 09 + 9 digits
};

  const addEmployee = () => {

    if (!newName.trim() || !newPosition.trim() || !newDepartment.trim() || !newEmploymentType.trim() || !newLevel.trim() || !newEmail.trim() || !newPhone.trim()) {
      setErrorMessageGeneral("You did not fill-in some fields!");
      return;
    } else {
      setErrorMessageGeneral("");
    }
    
    if (newName.length < 3) {
      setErrorNameMessage("Invalid, Name is too short!");
      return;
    } else {
      setErrorNameMessage("");
    };

   

    if (newPhone.length < 11) {
      setErrorPhoneMessage("Number contains 11 numbers only!");
      return;
    } else {
      setErrorPhoneMessage("");
    };

    if (!newEmail.includes("@gmail.com")) {
      setErrorEmailMessage("Invalid email, use (@gmail.com)");
      return;
    } else {
      setErrorEmailMessage("");
    };

    if (newZipcode.length < 4) {
      setErrorZipcodeMessage("Zipcode only contains 4 numbers!");
      return;
    } else {
      setErrorZipcodeMessage("")
    }



    

    
    const newEmployee : Employee = {
      id: Date.now(),
      name: newName,
      age: (Number(newAge)),
      position: newPosition,
      department: newDepartment,
      religion: newReligion,
      birthday: formatBirthday(newBirthday),
      employmentType: newEmploymentType,
      level: newLevel,
      salary: Number(newSalary.replace(/,/g, "")),
      contact: {
        phone: (Number(newPhone)),
        email: newEmail,
      },
      address: {
        houseNumber: (Number(newHouseNumber)),
        barangay: newBarangay,
        city: newCity,
        zipcode: (Number(newZipcode))
      },
      image: newImage
    };
       Alert.alert(
            "Confirmation",
            `You will add ${newName} to employee list are you sure?`,
            [
              {text: "Cancel", style: 'cancel'},
              {
                text: "Continue", style: 'destructive',
                onPress: () => {
                  setLoading(true)
                  setSeconds(5)
                  setShowEmployee(false)
   
                  const interval  = setInterval(() => {
                  setSeconds(prev => {
                    if (prev <= 1) {
                      clearInterval(interval);

                     
                      setEmployees(prev => [...prev, newEmployee]);
                      setAddedEmployeeHistory(prev => [...prev, newEmployee]);
                      resetAddForm();
                      setLastAddedId(newEmployee.id)
                      setLoading(false);
                      setShowModal(false);
                      setShowEmployee(true);
                      Alert.alert("Success", `${newName} added`)
                     
                  
                      return 0

                    }
                    return prev - 1;
                  })
              }, 1000);
            }
          }
        ]
      )
};

const pickNewImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });

  if (!result.canceled) {
    setNewImage({ uri: result.assets[0].uri });
  }
};

const takeNewPhoto = async () => {
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ["images"],
    quality: 1,
  });

  if (!result.canceled) {
    setNewImage({ uri: result.assets[0].uri });
  }
};

useEffect(() => {
  if (loading) {
    requestAnimationFrame(() => {
      modalScrollRef.current?.scrollToEnd({ animated: true });
    });
  }
}, [loading]);


useEffect(() => {
  if (loadingHistory) {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
  }
}, [loadingHistory]);


const [editLoading, setEditLoading] = useState<boolean>(false);
useEffect(() => {
  if (editLoading) {
    requestAnimationFrame(() => {
      modalUpdateRef.current?.scrollToEnd({animated: true})
    })
  }
}, [editLoading] )



const scrolltoTop = () => {
  scrollRef.current?.scrollTo({
    y: 0,
    animated: true,
  });
};






const openHistory = () => {
 Alert.alert(
  "Confirmation",
  "Open Added Employee History?",
  [
    {text: "Cancel", style: 'cancel'},
    {
      text: "Yes", style: 'destructive',
      onPress: () => {
        setShowHistoryModal(true);
        }
      }
    ]
  )
}

const clearButton = (id: number) => {
  Alert.alert(
    "Confirmation",
    "This employee will be permanently deleted, are you sure?",
    [
      {text: "cancel", style: 'cancel'},
      {
        text: 'Confirm', style: 'destructive',
        onPress: () => {
          setAddedEmployeeHistory(prev => prev.filter(emp => emp.id !== id));
                    
        }
      }
    ]
  )
};

const deleteEmployee = (id: number) => {
  Alert.alert(
    "Confirmation",
    "This employee will be permanently deleted, are you sure?",
    [
      {text: 'cancel', style: 'cancel'},
      {
        text: "Delete", style: 'destructive',
        onPress: () => {
          setEmployees(prev => prev.filter(emp => emp.id !== id));
        }
      }
    ]
  )
}

const [editName, setEditName] = useState<string>("");
const [editAge, setEditAge] = useState<string>("");
const [editPosition, setEditPosition] = useState<Employee["position"]>("Front-end Developer");
const [editDepartment, setEditDepartment] = useState<Employee["department"]>("IT-Department");
const [editReligion, setEditReligion] = useState<string>("");
const [editBirthday, setEditBirthday] = useState<string>("");
const [editEmploymentType, setEditEmploymentType] = useState<Employee["employmentType"]>('Contract');
const [editLevel, setEditLevel] = useState<Employee["level"]>('Junior');
const [editSalary, setEditSalary] = useState<string>("");
const [editPhone, setEditPhone] = useState<string>("");
const [editEmail, setEditEmail] = useState<string>("");
const [editHouseNumber, setEditHouseNumber] = useState<string>("");
const [editBarangay, setEditBarangay] = useState<string>("");
const [editCity, setEditCity] = useState<string>("");
const [editZipcode, setEditZipcode] = useState<string>("");
const [editImage, setEditImage] = useState<any>(null);
const [editEmployeeModal, setEditEmployeeModal] = useState<boolean>(false);
const [selectedId, setSelectedId] = useState<number | null>(null);

const [editSeconds, setEditSeconds] = useState<number>(0);
const [editEmployeeHistory, setEditEmployeeHistory] = useState<Employee[]>([]);

const select = (emp: Employee) => {
  Alert.alert(
    "Confirmation",
    `Edit ${emp.name}'s Information?`,
    [
      {text: "Cancel", style: 'cancel'},
      {
        text: "Continue", style: 'destructive',
        onPress: () => {
            setSelectedId(emp.id);
            setEditName(emp.name);
            setEditAge(String(emp.age));
            setEditPosition(emp.position);
            setEditDepartment(emp.department);
            setEditReligion(emp.religion);
            setEditBirthday(emp.birthday);
            setEditEmploymentType(emp.employmentType);
            setEditLevel(emp.level);
            setEditSalary(formatSalaryInput(String(emp.salary)));
            setEditPhone(String(emp.contact.phone));
            setEditEmail(emp.contact.email);
            setEditHouseNumber(String(emp.address.houseNumber));
            setEditBarangay(emp.address.barangay);
            setEditCity(emp.address.city);
            setEditZipcode(String(emp.address.zipcode));
            setEditImage(emp.image);
            setEditEmployeeModal(true);
          }
      }
    ]
  )
};



const confirmEdit = () => {

  if (selectedId === null) return;

  if (!editName.trim() || !editPosition.trim() || !editDepartment.trim() || !editEmploymentType.trim() || !editLevel.trim() || !editEmail.trim() || !editPhone.trim()) {
    Alert.alert("Please input required fields!");
    return;
  };

  const phoneDigits = editPhone.replace(/\D/g, "");

  if (phoneDigits.length !== 11) {
    Alert.alert(`Phone number contains 11 numbers only!`);
    return;
  };

  if (editZipcode.length !== 4) {
    Alert.alert(`Zipcode contains 4 numbers only!`);
    return;
  };

  Alert.alert(
    "Confirmation",
    `Are you sure you want to change this employee's information?`,
    [
      {text: 'Cancel', style: 'cancel'},
      {
        text: "Confirm", style: 'destructive',
        onPress: () => {
          setEditSeconds(3);
          setEditLoading(true);

          const interval = setInterval(() => {
            setEditSeconds(prev => {
              if (prev <= 1) {
                clearInterval(interval);

                const updatedEmployee : Employee = {
                  id: selectedId,
                  name: editName,
                  age: (Number(editAge)),
                  position: editPosition,
                  department: editDepartment,
                  religion: editReligion,
                  birthday: editBirthday,
                  employmentType: editEmploymentType,
                  level: editLevel,
                  salary: Number(editSalary.replace(/,/g, "")),
                  contact: {
                    phone: (Number(editPhone)),
                    email: editEmail,
                  },
                  address: {
                    houseNumber: (Number(editHouseNumber)),
                    barangay: editBarangay,
                    city: editCity,
                    zipcode: (Number(editZipcode)),
                  },
                  image: editImage


                }

                setEmployees(prev => 
                  prev.map(emp => emp.id === selectedId ? updatedEmployee : emp)
                );
                setEditEmployeeHistory(prev => [...prev, updatedEmployee]);
                setEditLoading(false);
                setEditEmployeeModal(false);
                requestAnimationFrame(() => {
                const y = employeePositions.current[selectedId];
                if (y !== undefined) {
                  scrollRef.current?.scrollTo({
                    y,
                    animated: true,
                  });
                }
              });
              
            

            
                Alert.alert(`Success!`, "Employee Information Updated!");
                return 0
              }
              return prev - 1
            })
          }, 1000);
        }
      }
    ]
  )
};

const resetAddForm = () => {
  setNewName("");
  setNewAge("");
  setNewPosition("Front-end Developer");
  setNewDepartment("IT-Department");
  setNewReligion("");
  setNewBirthday("");
  setNewEmployementType("Contract");
  setNewLevel("Junior");
  setNewSalary("");
  setNewPhone("");
  setNewEmail("");
  setNewHouseNumber("");
  setNewBarangay("");
  setNewCity("");
  setNewZipcode("");
  setNewImage(null);

  setErrorNameMessage("");
  setErrorPhoneMessage("");
  setErrorEmailMessage("");
  setErrorZipcodeMessage("");
  setErrorMessageGeneral("");
};

const pickEditImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });

  if (!result.canceled) {
    setEditImage({ uri: result.assets[0].uri });
  }
};

const takeEditPhoto = async () => {
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ["images"],
    quality: 1,
  });

  if (!result.canceled) {
    setEditImage({ uri: result.assets[0].uri });
  }
};

const employeePositions = useRef<Record<number, number>>({});

const [showUpdateHistory, setShowUpdateHistory] = useState<boolean>(false);

const openUpdateHistory = () => {
  Alert.alert(
    "Confirmation",
    "Open Updated Employee History?",
    [
      {text: "Cancel", style: 'cancel'},
      {
        text: 'Yes', style: 'destructive',
        onPress: () => {
          setShowUpdateHistory(true);
        }
      }
    ]
  )
};

const deleteUpdate = (id: number) => {
  Alert.alert(
    "Confirmation",
    "Delete Employee?",
    [
      {text: 'cancel', style: 'cancel'},
      {
        text: 'Delete', style: 'destructive',
        onPress: () => {
          setEditEmployeeHistory(prev => prev.filter(emp => emp.id !== id));
        }
      }
    ]
  )
}

const [lastAddedId, setLastAddedId] = useState<number | null>(null);

useEffect(() => {
  if (lastAddedId === null) return;

  const tryScroll = () => {
    const y = employeePositions.current[lastAddedId];

    if (y !== undefined) {
      scrollRef.current?.scrollTo({
        y,
        animated: true,
      });
      setLastAddedId(null); // reset after success
    } else {
      // try again next frame until layout is ready
      requestAnimationFrame(tryScroll);
    }
  };

  requestAnimationFrame(tryScroll);
}, [lastAddedId]);





  



  return (
    <SafeAreaView style = {[styles.mainContainer, {backgroundColor: theme.surface}]}>

      {/* OverAll ScrollView */ }
      <ScrollView
      ref={scrollRef}
      contentContainerStyle={{ padding: 20, gap: 15 }}
      horizontal={false}
      showsVerticalScrollIndicator={true}
      keyboardShouldPersistTaps="handled"
      decelerationRate="normal"
      nestedScrollEnabled={true}
      overScrollMode="always"
      scrollEventThrottle={16}
      onScrollBeginDrag={() => console.log("Scrolling...")}>
         {employees.length === 0 && (
            <Text style = {{color: theme.error, textAlign: 'center', fontSize: 28, fontWeight: 'bold'}}> No Employee Yet  </Text>
          )}

        {/* Employee Card Container */}
        <View style = {[styles.cardContainer, {backgroundColor: theme.surface}]}>

          {employees.map((emp) => (
            <View key={emp.id} 
              onLayout={event => {
              employeePositions.current[emp.id] = event.nativeEvent.layout.y;
              }}
              style = {[styles.employeeCard,  {backgroundColor: theme.inputBackground}]}>
             <Text style = {[styles.textEmployeeTitle, {color: theme.textPrimary}]}> Employee Information </Text>

              {/* Image and Info Head Container */}
              <View style = {[styles.imageandInfoHeadContainer, {backgroundColor: theme.inputBackground}]}>
                {emp.image ? (
                  <Image source={emp.image} style={[styles.imageEmployee]}/>
                ) : (
                  <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> No Photo Available </Text>
                )}
            
              {/* Text Information Head Container to be flex  */}
                <View style = {[styles.textInfoContainer, {backgroundColor: theme.inputBackground}]}>
                  {emp.name ? (
                    <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 👤 Name: </Text> {emp.name} </Text>
                  ): (
                    <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 👤 Name: Not stated </Text>
                  )}
                  
                  {emp.age ? (
                    <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 🎂 Age: </Text> {emp.age} </Text>
                  ): (
                    <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 🎂 Age: Not stated </Text>
                  )}

                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 💼 Position: </Text> {emp.position} </Text>
                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 🏢 Department: </Text> {emp.department} </Text>

                   {emp.religion ? (
                    <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> ✝️ Religion: </Text> {emp.religion} </Text>
                  ): (
                    <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> ✝️ Religion: Not stated </Text>
                  )}

                  {emp.birthday ? (
                    <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 📅 Birthday: </Text> {emp.birthday} </Text>
                  ): (
                    <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 📅 Birthday: Not stated </Text>
                  )}

                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> ⏰ Employement Type: </Text> {emp.employmentType} </Text>
                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 🏆 Employee Level: </Text> {emp.level} </Text>

                  {emp.salary ? (
                    <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 💰 Salary: </Text> {emp.salary} </Text>
                  ): (
                    <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 💰 Salary: Not stated </Text>
                  )}
                </View>
                {/* Text Information Head Container to be flex  */}
                </View>
                {/* Image and Info Head Container */}

                {/* TextSubHeader and footer */}
                <View style = {[styles.divider, {backgroundColor: theme.textPrimary}]}/>
                <Text style = {[styles.textInfoSubHeadTitle, {color: theme.textPrimary}]}> Contact Information </Text>
                <Text style = {[styles.textInfoSubHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 📞 Phone: </Text> {emp.contact.phone}</Text>
                <Text style = {[styles.textInfoSubHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 📧 Email: </Text> {emp.contact.email}</Text>
                <View style = {[styles.divider, {backgroundColor: theme.textPrimary}]}/>

                <Text style = {[styles.textInfoFooterTitle, {color: theme.textPrimary}]}> Address Information  </Text>
                {emp.address.houseNumber? (
                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 🏠 House No. </Text> {emp.address.houseNumber} </Text>
                  ): (
                  <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 🏠 House No. Not stated </Text>
                )}

                {emp.address.barangay? (
                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 📍Barangay: </Text> {emp.address.barangay} </Text>
                  ): (
                  <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 📍Barangay: Not stated </Text>
                )}

                {emp.address.zipcode? (
                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 🌆 Zipcode: </Text> {emp.address.zipcode} </Text>
                  ): (
                  <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 🌆 Zipcode: Not stated </Text>
                )}

                {emp.address.city? (
                  <Text style = {[styles.textInfoHead, {color: theme.textPrimary}]}> <Text style = {{fontWeight: 'bold'}}> 🧾 City: </Text> {emp.address.city} </Text>
                ): (
                  <Text style = {{fontSize: 14, fontWeight: 'bold', color: theme.error}}> 🧾 City: Not stated </Text>
                )}
                {/* TextSubHeader and footer */}
                
                {/* Pressable Edit Button */ }
                  <Pressable
                  onPress={()=>deleteEmployee(emp.id)}
                  onLongPress={() => alert("Long pressed")}
                  delayLongPress={400}
                  android_ripple={{ color: "#4818e5ff" }}
                  hitSlop={10}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                  styles.buttonDeleteEmployee,
                  pressed && {opacity: 0.1 }]}>
                    <Text style = {{color: theme.error, fontSize: 16, fontWeight: 'bold', textAlign: 'center'}}> Delete Employee  </Text>
                 </Pressable>
                 <Pressable
                  onPress={()=>select(emp)}
                  onLongPress={() => alert("Long pressed")}
                  delayLongPress={400}
                  android_ripple={{ color: "#4818e5ff" }}
                  hitSlop={10}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                  styles.buttonUpdate,
                  pressed && {opacity: 0.1 }]}>
                    <Text style = {[styles.textButtonUpdate]}> Update Information </Text>
                 </Pressable>
            </View>
          ))}
        </View>
        {/* Employee Card Container */}


        {/* Pressable for Adding Students */}
        <Pressable
        onPress={() => setShowModal(true)}
        onLongPress={() => alert("Long pressed")}
        delayLongPress={400}
        android_ripple={{ color: "#4818e5ff" }}
        hitSlop={10}
        accessibilityRole="button"
        style={({ pressed }) => [
        styles.buttonOpenModal,
        pressed && {opacity: 0.1 }]}>

          <Text style = {[styles.textButton, {color: theme.textPrimary}]}> Create or Add Employee </Text>
        </Pressable>
        
        {/* Modal For Adding Students */}
        <Modal visible={showModal}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
        hardwareAccelerated={true}
        statusBarTranslucent={true}>

          {/* KeyboardAvoiding View for Adding Students */}
          <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={80}
          style={{ flex: 1 }}>

            {/* ScrollView for Adding Students */}
            <ScrollView
            ref={modalScrollRef}
            contentContainerStyle={{ padding: 20 }}
            horizontal={false}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
            decelerationRate="normal"
            nestedScrollEnabled={true}
            overScrollMode="always"
            scrollEventThrottle={16}
            onScrollBeginDrag={() => console.log("Scrolling...")}>

            


          
          {/* Modal Container for Adding Students */ }
            <View style = {[styles.modalContainer, {backgroundColor: theme.surface}]}>

              {/* Modal Card */}
              <View style = {[styles.modalCard, {backgroundColor: theme.surface}]}>
                <Text style = {[styles.textInputTitle, {color: theme.textPrimary}]}> Add New Employee Below </Text>
                   
                   {/* PHOTO BUTTONS CONTAINER */}
                   <View style = {[styles.photoContainer, {backgroundColor: theme.surface}]}> 
                    <Pressable
                        onPress={takeNewPhoto}
                        onLongPress={() => alert("Long pressed")}
                        delayLongPress={400}
                        android_ripple={{ color: "#4818e5ff" }}
                        hitSlop={10}
                        accessibilityRole="button"
                        style={({ pressed }) => [
                        styles.buttonTakePhoto,
                        pressed && {opacity: 0.1 }
                        ]}>
                          <Text style = {[styles.textButton]}> Take Photo </Text>
                      </Pressable>
                      <Pressable
                        onPress={pickNewImage}
                        onLongPress={() => alert("Long pressed")}
                        delayLongPress={400}
                        android_ripple={{ color: "#4818e5ff" }}
                        hitSlop={10}
                        accessibilityRole="button"
                        style={({ pressed }) => [
                        styles.buttonPickImage,
                        pressed && {opacity: 0.1 }
                        ]}>
                          <Text style = {[styles.textButton]}> Choose Photo </Text>
                      </Pressable>
                    </View>
                    {/* PHOTO BUTTONS CONTAINER */}
                  
                  {/* Image Preview */}
                  {newImage && <Image source={newImage} style={[styles.imagePreview]}/>}
                  {newImage ? (
                    <Text style = {{color: theme.textPrimary, textAlign: 'center', fontWeight: 'bold'}}> Image Preview </Text>
                  ) : (
                    <Text style = {{color: theme.error, textAlign: 'center', fontWeight: 'bold'}}> Upload Photo Here </Text>
                  )}
                  {/* Image Preview */}
                  
                  {/* New Name */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Name'
                  value={newName}
                  onChangeText={setNewName}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {errorNameMessage && (
                    <Text style={{fontSize: 12, textAlign: 'center', fontWeight: 'bold', color: errorNameMessage && theme.error}}>
                      {errorNameMessage}
                    </Text>
                  )}
                  {/* New Name */}

                  {/* New Age */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Age'
                  value={newAge}
                  onChangeText={setNewAge}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  keyboardType='number-pad'
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New Age */}

                  {/* New Religion */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Religion'
                  value={newReligion}
                  onChangeText={setNewReligion}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New Religion */}

                  {/* New Birthday */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='MM/DD/YY'
                  value={newBirthday}
                  onChangeText={(text) => setNewBirthday(formatBirthday(text))}
                  cursorColor={theme.accent}
                  placeholderTextColor={theme.textPrimary}
                  editable={!loading}
                  keyboardType='numbers-and-punctuation'
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New Birthday */}

                  {/* New Position */}
                  <Text style={styles.label}> Employee Position </Text>
                  <View style={{ flexDirection: 'column', justifyContent: 'space-between', gap: 10, paddingHorizontal: 24 }}>
                  {(["Front-end Developer", "Backend Developer", "Full Stack Developer", "Mobile Developer", "Software Engineer", "QA Tester", "DevOps Engineer", "System Administrator"] as const).map(type => (
                  <Pressable
                  key={type}
                  onPress={() => setNewPosition(type)}
                  disabled={loading}
                  style={[styles.selectPosition,
                  {
                  backgroundColor: newPosition === type ? theme.accent : theme.inputBackground,
                  borderColor: theme.border,
                  },
                  ]}>
                    <Text style={{color: newPosition === type ? theme.accentText : theme.textPrimary,}}>
                    {type}
                    </Text>
                  </Pressable>
                ))}
                </View>
                {/* New Position */}

                {/* New Department */}
                  <Text style={styles.label}> Employee Department </Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10, paddingHorizontal: 24 }}>
                  {(["IT-Department", "Engineering Department"] as const).map(type => (
                  <Pressable
                  key={type}
                  onPress={() => setNewDepartment(type)}
                  disabled={loading}
                  style={[styles.selectDepartment,
                  {
                  backgroundColor: newDepartment === type ? theme.accent : theme.inputBackground,
                  borderColor: theme.border,
                  },
                  ]}>
                    <Text style={{color: newDepartment === type ? theme.accentText : theme.textPrimary,}}>
                    {type}
                    </Text>
                  </Pressable>
                ))}
                </View>
                {/* New Department */}

                  {/* New Employment Type */}
                  <Text style={styles.label}> Employment Type </Text>
                  <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 24 }}>
                  {(["Contract", "Part-time", "Full-time"] as const).map(type => (
                  <Pressable
                  key={type}
                  onPress={() => setNewEmployementType(type)}
                  disabled={loading}
                  style={[styles.selectButton,
                  {
                  backgroundColor: newEmploymentType === type ? theme.accent : theme.inputBackground,
                  borderColor: theme.border,
                  },
                  ]}>
                    <Text style={{color: newEmploymentType === type ? theme.accentText : theme.textPrimary,}}>
                    {type}
                    </Text>
                  </Pressable>
                ))}
                </View>
                {/* New Employment Type */}

                {/* Employment Level */}
                <Text style={styles.label}> Employment Level </Text>
                <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 24 }}>
                  {(["Junior", "Mid", "Senior"] as const).map(level => (
                    <Pressable
                      key={level}
                      onPress={() => setNewLevel(level)}
                      disabled={loading}
                      style={[styles.selectButton,
                        {
                          backgroundColor: newLevel === level ? theme.accent : theme.inputBackground,
                          borderColor: theme.border,
                        },
                      ]}>
                      <Text style={{color: newLevel === level ? theme.accentText : theme.textPrimary,fontWeight: 'bold',}}>
                        {level}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                {/* Employment Level */}

                  {/* New Salary */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Salary'
                  value={newSalary}
                  onChangeText={(text) => setNewSalary(formatSalaryInput(text))}
                  cursorColor={theme.accent}
                  keyboardType='number-pad'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New Salary */}

                  {/* New Phone */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Phone'
                  value={newPhone}
                  onChangeText={(text) => setNewPhone(formatPhoneInput(text))}
                  cursorColor={theme.accent}
                  keyboardType='phone-pad'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {errorPhoneMessage && (
                    <Text style={{fontSize: 12, textAlign: 'center', fontWeight: 'bold', color: errorPhoneMessage && theme.error}}>
                      {errorPhoneMessage}
                    </Text>
                  )}
                  {/* New Phone */}

                  {/* New Email */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Email'
                  value={newEmail}
                  onChangeText={setNewEmail}
                  cursorColor={theme.accent}
                  keyboardType='email-address'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {errorEmailMessage && (
                    <Text style={{fontSize: 12, textAlign: 'center', fontWeight: 'bold', color: errorEmailMessage && theme.error}}>
                      {errorEmailMessage}
                    </Text>
                  )}
                  {/* New Email */}

                  {/* New House Number */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='House No.'
                  value={newHouseNumber}
                  onChangeText={setNewHouseNumber}
                  cursorColor={theme.accent}
                  keyboardType='number-pad'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New House Number */}

                  {/* New Barangay */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Barangay'
                  value={newBarangay}
                  onChangeText={setNewBarangay}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New Barangay */}

                  {/* New City*/}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='City'
                  value={newCity}
                  onChangeText={setNewCity}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* New City */}

                  {/* New ZipCode */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Zipcode'
                  value={newZipcode}
                  onChangeText={setNewZipcode}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  keyboardType='number-pad'
                  maxLength={4}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {errorZipcodeMessage && (
                    <Text style={{fontSize: 12, textAlign: 'center', fontWeight: 'bold', color: errorZipcodeMessage && theme.error}}>
                      {errorZipcodeMessage}
                    </Text>
                  )}
                  {/* New Zipcode */}
                  {errorMessageGeneral && (
                    <Text style = {[styles.textError, {color: errorMessageGeneral ? theme.error : theme.textPrimary}]}>
                      {errorMessageGeneral}
                    </Text>
                  )}

                  {/* Pressable for Submit Employee */}
                  <Pressable
                  onPress={addEmployee}
                  onLongPress={() => alert("Long pressed")}
                  delayLongPress={400}
                  android_ripple={{ color: "#4818e5ff" }}
                  disabled={loading}
                  hitSlop={10}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                  styles.buttonSubmitEmployee,
                  pressed && {opacity: 0.2 }]}>
                    <Text style = {[styles.textButton, {color: theme.textPrimary}]}> Add Employee </Text>
                  </Pressable>
                    {/* Pressable for Cancel Employee */}

                     {/* Pressable for Cancel Employee */}
                    <Pressable
                    onPress={() => {
                      setShowModal(false);
                      setNewName("");
                      setNewAge("");
                      setNewPosition('Front-end Developer');
                      setNewDepartment('IT-Department');
                      setNewReligion("");
                      setNewEmployementType('Contract');
                      setNewLevel('Junior');
                      setNewSalary("");
                      setNewEmail("");
                      setNewPhone("");
                      setNewBirthday("");
                      setNewHouseNumber("");
                      setNewBarangay("");
                      setNewCity("");
                      setNewZipcode("");
                      setNewImage(null);
                      setErrorZipcodeMessage("");
                      setErrorEmailMessage("");
                      setErrorNameMessage("");
                      setErrorPhoneMessage("");
                      
                    }}
                    onLongPress={() => alert("Long pressed")}
                    delayLongPress={400}
                    android_ripple={{ color: "#4818e5ff" }}
                    disabled={loading}
                    hitSlop={10}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                    styles.buttonCancel,
                    pressed && {opacity: 0.1 }]}>
                      <Text style = {[styles.textButton, {color: theme.textPrimary}]}> Cancel </Text>
                    </Pressable>
                    {/* Pressable for Cancel Employee */}

                    {loading && (
                      <>
                      <ActivityIndicator size={'large'} color="#3B82F6" animating={true} hidesWhenStopped={true}/>
                      <Text style = {[styles.textLoading, {color: theme.success}]}> Creating Employee... {seconds}s </Text>
                      </>
                    )}

                    
              
              </View>
              {/* Modal Card */}
            
            </View>
            {/* Modal Container for Adding Students */ }

          </ScrollView>
          {/* ScrollView for Adding Students */}
          
        </KeyboardAvoidingView>
        {/* KeyboardAvoiding View for Adding Students */}

      </Modal>
      {/* Modal For Adding Students */}
        
        {/* Added History Button */}
        <Pressable
        onPress={openHistory}
        onLongPress={() => alert("Long pressed")}
        delayLongPress={400}
        android_ripple={{ color: "#4818e5ff" }}
        hitSlop={10}
        accessibilityRole="button"
        style={({ pressed }) => [
        styles.buttonOpenHistory,
        pressed && {opacity: 0.1 }]}>
          <Text style = {[styles.textButton, {color: theme.textPrimary}]}> Added Employee History </Text>
          <Text style = {{color: theme.textPrimary, fontSize: 12, textAlign: 'center', }}> Click to see more </Text>
        </Pressable>

        {loadingHistory && (
          <>
          <ActivityIndicator size={'large'} color="#60A5FA" animating={true} hidesWhenStopped={true}/>
         <Text style = {{textAlign: 'center', fontWeight: 'bold', color: theme.textPrimary}}> Opening History... {secondsHistory}s</Text>
         </>
        )}
        {/* Added History Button */}

        {/* Modal History */}
        <Modal visible={showHistoryModal} animationType="slide" 
        onRequestClose={() => setShowHistoryModal(false)}
        hardwareAccelerated={true}
        statusBarTranslucent={true}>

          {/* KeyboardAvoidingView for History Modal */}
          <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={80}
          style={{ flex: 1 }}>

            {/* Scrolview for modal history */}
            <ScrollView
            contentContainerStyle={{ padding: 20, gap: 15 }}
            horizontal={false}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
            decelerationRate="normal"
            nestedScrollEnabled={true}
            overScrollMode="always"
            scrollEventThrottle={16}
            onScrollBeginDrag={() => console.log("Scrolling...")}>

              {/* History Modal Container */}
              
              
              
              <View style = {[styles.modalHistoryContainer, {backgroundColor: theme.accent}]}>

                
                
                {/* History Modal Card */}
                <View style = {[styles.modalHistoryCard, {backgroundColor: theme.accent}]}>
                  <Text style = {{color: theme.textPrimary, fontSize: 26, fontWeight: 'bold', textAlign: 'center'}}> Added Employee History </Text>

                  {addedEmployeeHistory.length === 0 ? (
                    <Text style = {{textAlign: 'center', fontSize: 20, fontWeight: 'bold', color: theme.error, marginTop: 300}}> No Added Employee Yet </Text>
                  ) : (
                    <>
                    {addedEmployeeHistory.map((emp, index) => (
                      <View key={emp.id} style = {[styles.historyEmployeeOutput, {backgroundColor: theme.accent}]}>
                        <Text style = {[styles.textEmployeeHistory, {color: theme.textPrimary}]}> {index + 1}. 👤 Name: {emp.name} | Age: {emp.age} </Text>
                        <Pressable
                        onPress={()=>clearButton(emp.id)}
                        onLongPress={() => alert("Long pressed")}
                        delayLongPress={400}
                        android_ripple={{ color: "#4818e5ff" }}
                        hitSlop={10}
                        accessibilityRole="button"
                        style={({ pressed }) => [
                        styles.buttonDeleteEmployee,
                        pressed && {opacity: 0.1 }]}>
                          <Text style = {[styles.textButton, {color: theme.error}]}> Delete Employee </Text>
                        </Pressable>
                        <View style = {[styles.divider, {backgroundColor: theme.textPrimary}]}/>
                      </View>
                    ))}
                    </>
                  )}
                   <Pressable
                    onPress={() => setShowHistoryModal(false)}
                    onLongPress={() => alert("Long pressed")}
                    delayLongPress={400}
                    android_ripple={{ color: "#4818e5ff" }}
                    hitSlop={10}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                    styles.buttonCloseModal,
                    pressed && {opacity: 0.1 }]}>
                      <Text style = {[styles.textButton]}> Close History </Text>
                    </Pressable>
                </View>
                {/* History Modal Card */}
              
              
              
              
              
              
              
              </View>
              {/* History Modal Container */}

            </ScrollView>
            {/* Scrolview for modal history */}
            
            
            </KeyboardAvoidingView>
          {/* KeyboardAvoidingView for History Modal */}


        </Modal>
        {/* Modal History */}
          
           

        {/* Modal For Updating Employee */ }
        <Modal 
        
        visible={editEmployeeModal} animationType="slide" 
        onRequestClose={() => setShowHistoryModal(false)}
        hardwareAccelerated={true}
        statusBarTranslucent={true}>
          
          {/* Keyboard for Updatinng Employee */}
          <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={80}
          style={{ flex: 1 }}>
            
            {/* ScrollView for Updatinng Employee */}
            <ScrollView
            ref={modalUpdateRef}
            contentContainerStyle={{ padding: 20, gap: 15 }}
            horizontal={false}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
            decelerationRate="normal"
            nestedScrollEnabled={true}
            overScrollMode="always"
            scrollEventThrottle={16}
            onScrollBeginDrag={() => console.log("Scrolling...")}>

              {/* View Modal Container  for Updatinng Employee */}
              <View style = {[styles.modalContainerUpdateEmployee, {backgroundColor: theme.success}]}>

                {/* Modal Card for Updatinng Employee */}
                <View style = {[styles.modalCardUpdateEmployee, {backgroundColor: theme.success}]}>

                  <Text style = {[styles.textInputTitle, {color: theme.textPrimary}]}> Update Employee's Information </Text>
                   
                   {/* PHOTO BUTTONS CONTAINER */}
                   <View style = {[styles.photoContainerUpdate, {backgroundColor: theme.success}]}> 
                    <Pressable
                        onPress={takeEditPhoto}
                        onLongPress={() => alert("Long pressed")}
                        delayLongPress={400}
                        android_ripple={{ color: "#4818e5ff" }}
                        hitSlop={10}
                        accessibilityRole="button"
                        style={({ pressed }) => [
                        styles.buttonTakeEditPhoto,
                        pressed && {opacity: 0.1 }
                        ]}>
                          <Text style = {[styles.textButton]}> Take New  Photo </Text>
                      </Pressable>
                      <Pressable
                        onPress={pickEditImage}
                        onLongPress={() => alert("Long pressed")}
                        delayLongPress={400}
                        android_ripple={{ color: "#4818e5ff" }}
                        hitSlop={10}
                        accessibilityRole="button"
                        style={({ pressed }) => [
                        styles.buttonPickEditImage,
                        pressed && {opacity: 0.1 }
                        ]}>
                          <Text style = {[styles.textButton]}> Choose New Photo </Text>
                      </Pressable>
                    </View>
                    {/* PHOTO BUTTONS CONTAINER */}
                  
                  {/* Image Preview */}
                  {editImage && <Image source={editImage} style={[styles.imagePreview]}/>}
                  {editImage ? (
                    <Text style = {{color: theme.textPrimary, textAlign: 'center', fontWeight: 'bold'}}> Image Preview </Text>
                  ) : (
                    <Text style = {{color: theme.error, textAlign: 'center', fontWeight: 'bold'}}> Update Photo Here </Text>
                  )}
                  {/* Image Preview */}
                  
                  {/* Edit Name */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Name'
                  value={editName}
                  onChangeText={setEditName}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Name */}

                  {/* Edit Age */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Age'
                  value={editAge}
                  onChangeText={setEditAge}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  keyboardType='number-pad'
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Age */}

                  {/* Edit Religion */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Religion'
                  value={editReligion}
                  onChangeText={setEditReligion}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Religion */}

                  {/* Edit Birthday */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='MM/DD/YY'
                  value={editBirthday}
                  onChangeText={(text) => setEditBirthday(formatBirthday(text))}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  keyboardType='numbers-and-punctuation'
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Birthday */}

                  {/* Edit Position */}
                  <Text style={styles.label}> Employee Position </Text>
                  <View style={{ flexDirection: 'column', justifyContent: 'space-between', gap: 10, paddingHorizontal: 24 }}>
                  {(["Front-end Developer", "Backend Developer", "Full Stack Developer", "Mobile Developer", "Software Engineer", "QA Tester", "DevOps Engineer", "System Administrator"] as const).map(type => (
                  <Pressable
                  key={type}
                  onPress={() => setEditPosition(type)}
                  disabled={loading}
                  style={[styles.selectPosition,
                  {
                  backgroundColor: editPosition === type ? theme.accent : theme.inputBackground,
                  borderColor: theme.border,
                  },
                  ]}>
                    <Text style={{color: editPosition === type ? theme.accentText : theme.textPrimary,}}>
                    {type}
                    </Text>
                  </Pressable>
                ))}
                </View>
                {/* Edit Position */}

                {/* Edit Department */}
                  <Text style={styles.label}> Employee Department </Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10, paddingHorizontal: 24 }}>
                  {(["IT-Department", "Engineering Department"] as const).map(type => (
                  <Pressable
                  key={type}
                  onPress={() => setEditDepartment(type)}
                  disabled={loading}
                  style={[styles.selectDepartment,
                  {
                  backgroundColor: editDepartment === type ? theme.accent : theme.inputBackground,
                  borderColor: theme.border,
                  },
                  ]}>
                    <Text style={{color: editDepartment === type ? theme.accentText : theme.textPrimary,}}>
                    {type}
                    </Text>
                  </Pressable>
                ))}
                </View>
                {/* Edit Department */}

                  {/* Edit Employment Type */}
                  <Text style={styles.label}> Employment Type </Text>
                  <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 24 }}>
                  {(["Contract", "Part-time", "Full-time"] as const).map(type => (
                  <Pressable
                  key={type}
                  onPress={() => setEditEmploymentType(type)}
                  disabled={loading}
                  style={[styles.selectButton,
                  {
                  backgroundColor: editEmploymentType === type ? theme.accent : theme.inputBackground,
                  borderColor: theme.border,
                  },
                  ]}>
                    <Text style={{color: editEmploymentType === type ? theme.accentText : theme.textPrimary,}}>
                    {type}
                    </Text>
                  </Pressable>
                ))}
                </View>
                {/* Edit Employment Type */}

                {/* Edit Level */}
                <Text style={styles.label}> Employment Level </Text>
                <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 24 }}>
                  {(["Junior", "Mid", "Senior"] as const).map(level => (
                    <Pressable
                      key={level}
                      onPress={() => setEditLevel(level)}
                      disabled={loading}
                      style={[styles.selectButton,
                        {
                          backgroundColor: editLevel === level ? theme.accent : theme.inputBackground,
                          borderColor: theme.border,
                        },
                      ]}>
                      <Text style={{color: editLevel === level ? theme.accentText : theme.textPrimary,fontWeight: 'bold',}}>
                        {level}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                {/* Edit Level */}

                  {/* Edit Salary */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Salary'
                  value={editSalary}
                  onChangeText={(text) => setEditSalary(formatSalaryInput(text))}
                  cursorColor={theme.accent}
                  keyboardType='number-pad'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Salary */}

                  {/* Edit Phone */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Phone'
                  value={editPhone}
                  onChangeText={(text) => setEditPhone(formatPhoneInput(text))}
                  cursorColor={theme.accent}
                  keyboardType='phone-pad'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Phone */}

                  {/* Edit Email */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Email'
                  value={editEmail}
                  onChangeText={setEditEmail}
                  cursorColor={theme.accent}
                  keyboardType='email-address'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Email */}

                  {/* Edit  House Number */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='House No.'
                  value={editHouseNumber}
                  onChangeText={setEditHouseNumber}
                  cursorColor={theme.accent}
                  keyboardType='number-pad'
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit House Number */}

                  {/* Edit Barangay */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Barangay'
                  value={editBarangay}
                  onChangeText={setEditBarangay}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Barangay */}

                  {/* Edit City*/}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='City'
                  value={editCity}
                  onChangeText={setEditCity}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit City */}

                  {/* Edit ZipCode */}
                  <TextInput style = {[styles.input, {backgroundColor: theme.inputBackground, borderColor: theme.border}]}
                  placeholder='Zipcode'
                  value={editZipcode}
                  onChangeText={setEditZipcode}
                  cursorColor={theme.accent}
                  editable={!loading}
                  placeholderTextColor={theme.textPrimary}
                  keyboardType='number-pad'
                  maxLength={4}
                  onFocus={() => console.log("Focus")}
                  onBlur={() => console.log("Blur")}/>
                  {/* Edit Zipcode */}
                
                  {/* Pressable for Edit Employee */}
                  <Pressable
                  onPress={confirmEdit}
                  onLongPress={() => alert("Long pressed")}
                  delayLongPress={400}
                  android_ripple={{ color: "#4818e5ff" }}
                  disabled={loading}
                  
                  hitSlop={10}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                  styles.buttonEditEmployee,
                  pressed && {opacity: 0.2 }]}>
                    <Text style = {[styles.textButtonSaveInformation, {color: theme.textPrimary}]}> Save Information </Text>
                  </Pressable>
                    {/* Pressable for Cancel Employee */}

                     {/* Pressable for Cancel Employee */}
                    <Pressable
                    onPress={() => {
                      setEditEmployeeModal(false);
                      setEditName("");
                      setEditAge("");
                      setEditPosition('Front-end Developer');
                      setEditDepartment('IT-Department');
                      setEditReligion("");
                      setEditEmploymentType('Contract');
                      setEditLevel('Junior');
                      setEditSalary("");
                      setEditEmail("");
                      setEditPhone("");
                      setEditBirthday("");
                      setEditHouseNumber("");
                      setEditBarangay("");
                      setEditCity("");
                      setEditZipcode("");
                      setEditImage(null);
                    }}
                    onLongPress={() => alert("Long pressed")}
                    delayLongPress={400}
                    android_ripple={{ color: "#4818e5ff" }}
                    disabled={loading}
                    hitSlop={10}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                    styles.buttonCancel,
                    pressed && {opacity: 0.1 }]}>
                      <Text style = {[styles.textButton, {color: theme.textPrimary}]}> Cancel Edit  </Text>
                    </Pressable>
                </View>

                {editLoading && (
                  <>
                  <ActivityIndicator size={'large'} color="#3B82F6" animating={true}/>
                  <Text style = {[styles.textLoading, {color: theme.textPrimary}]}> Saving information... {editSeconds}s </Text>
                  </>
                )}
                {/* Modal Card for Updatinng Employee */}


              </View>
              {/* View Modal Container  for Updatinng Employee */}
            </ScrollView>
            {/* ScrollView for Updatinng Employee */}
          </KeyboardAvoidingView>
           {/* Keyboard for Updatinng Employee */}


        </Modal>
        {/* Modal For Updating Employee */ }
          
            <Pressable
            onPress={openUpdateHistory}
            onLongPress={() => alert("Long pressed")}
            delayLongPress={400}
            android_ripple={{ color: "#4818e5ff" }}
            hitSlop={10}
            accessibilityRole="button"
            style={({ pressed }) => [
            styles.buttonUpdateHistory,
            pressed && {opacity: 0.1 }]}>
              <Text style = {[styles.textButton]}> Updated Employee History </Text>
            </Pressable>

            {/* Modal Update History */}
            <Modal visible={showUpdateHistory} animationType="slide" 
            onRequestClose={() => setShowHistoryModal(false)}
            hardwareAccelerated={true}
            statusBarTranslucent={true}>

              {/* KeyboardAvoidingView for Update History Modal */}
              <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              keyboardVerticalOffset={80}
              style={{ flex: 1 }}>

                {/* Scrolview for Update modal history */}
                <ScrollView
                contentContainerStyle={{ padding: 20, gap: 15 }}
                horizontal={false}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
                decelerationRate="normal"
                nestedScrollEnabled={true}
                overScrollMode="always"
                scrollEventThrottle={16}
                onScrollBeginDrag={() => console.log("Scrolling...")}>

                  {/* Container for Update History */}
                  <View style = {[styles.containerUpdateHistory, {backgroundColor: theme.accent}]}>

                    {/* Modal Card for Update History */}
                    <View  style = {[styles.modalCardUpdateHistory, {backgroundColor: theme.accent}]}>
                      <Text style = {[styles.textTitleUpdateHistory, {color: theme.textPrimary}]}> Updated Employee History </Text>
                      {editEmployeeHistory.length === 0 && (
                        <Text style = {{color: theme.error, fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginTop: 300}}> No Updated Employee Yet </Text>
                      )}
                      {editEmployeeHistory.map((his, index) => (
                        <View key={his.id} style = {[styles.outputContainerUpdateHistory]}>
                          <Text style = {[styles.textOutputUpdated, {color: theme.textPrimary}]}> {index + 1}. Name: {his.name} | Age: {his.age}</Text>
                          

                          <Pressable
                          onPress={()=>deleteUpdate(his.id)}
                          onLongPress={() => alert("Long pressed")}
                          delayLongPress={400}
                          android_ripple={{ color: "#4818e5ff" }}
                          hitSlop={10}
                          accessibilityRole="button"
                          style={({ pressed }) => [
                          styles.buttonDeleteEmployeeHistory,
                          pressed && {opacity: 0.1 }]}>
                            <Text style = {{color: theme.error, fontSize: 22, textAlign: 'center', fontWeight: 'bold'}}> Delete </Text>
                          </Pressable>
                        </View>
                      ))}
                      <Pressable
                          onPress={()=>setShowUpdateHistory(false)}
                          onLongPress={() => alert("Long pressed")}
                          delayLongPress={400}
                          android_ripple={{ color: "#4818e5ff" }}
                          hitSlop={10}
                          accessibilityRole="button"
                          style={({ pressed }) => [
                          styles.buttonCloseUpdateHistory,
                          pressed && {opacity: 0.1 }]}>
                            <Text style = {[styles.textButton]}> Close </Text>
                          </Pressable>

                      
                    </View>


                    {/* Modal Card for Update History */}

                  </View>
                  {/* Container for Update History */}
                
                </ScrollView>
                {/* Scrolview for Update modal history */}

              </KeyboardAvoidingView>
              {/* KeyboardAvoidingView for Update History Modal */}
            </Modal>
            {/* Modal Update History */}

          <Pressable
            onPress={scrolltoTop}
            onLongPress={() => alert("Long pressed")}
            delayLongPress={400}
            android_ripple={{ color: "#4818e5ff" }}
            hitSlop={10}
            accessibilityRole="button"
            style={({ pressed }) => [
            styles.buttonScrolltoTop,
            pressed && {opacity: 0.1 }]}>

              <Text style = {[styles.textScrolltoTop, {color: theme.textPrimary}]}> Scroll to Top </Text>
            </Pressable>
        </ScrollView>
    {/* Overall ScrollView */ }
  </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    

  },

  cardContainer: {
   gap: 20,
   flexDirection: 'row',
   flexWrap: 'wrap'




  },

  employeeCard: {
  width: "100%",
  borderRadius: 20,
  paddingVertical: 20,
  paddingHorizontal: 10,
  gap: 10,
  shadowColor: "#000",
  shadowOffset: { width: 0 ,height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 8,
  elevation: 0,
  alignSelf: "center",
  
  

  },

  textEmployeeTitle: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold'

  },

  imageandInfoHeadContainer: {
    flexDirection: 'row',
    gap: 15
    

  },

  imageEmployee: {
    width: 120,
    height: 200,
    borderRadius: 20
  },

  textInfoContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 5,
    textAlign: 'left'
    

  },

  textInfoHead: {
    textAlign: 'left',
    fontSize: 14,
    fontStyle: 'italic'

  },

  divider: {
    height: 1,
    paddingVertical: 1,



  },

  textInfoSubHeadTitle: {
   
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'

  },

  textInfoSubHead: {
    textAlign: 'left',
    fontSize: 12,
    fontStyle: 'italic'

  },

  textInfoFooterTitle: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'

  },

  textInfoFooter: {
    textAlign: 'left',
    fontSize: 12,
    fontStyle: 'italic'

  },
  
  buttonOpenModal: {
    backgroundColor: "#3B82F6",
    paddingVertical: 10,
    borderRadius: 20 

  },

  textButton: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold'

  },

  modalContainer: {
    flex: 1,
    gap: 10

  },

  modalCard: {
    width: "100%",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 24,
    gap: 15,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0 ,height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
    alignSelf: "center",


  },

  textInputTitle: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold'

  },

  input: {
    width: "90%",
    alignSelf: "center",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    fontWeight: 'bold'
  

  },

  buttonSubmitEmployee: {
    backgroundColor: "#22C55E",
    paddingVertical: 10,
    borderRadius: 20

  },

  buttonCancel: {
    backgroundColor: "#FACC15",
    paddingVertical: 10,
    borderRadius: 20

  },

  label: {
    fontWeight: 'bold',
    paddingHorizontal: 24

  },

  selectButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 20,
    borderRadius: 20,
    paddingHorizontal: 10

  },

  textLoading: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold'
  },

  photoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10

  },

  buttonTakePhoto: {
    backgroundColor: "#22C55E",
    paddingVertical: 10,
    borderRadius: 20,
    paddingHorizontal: 10

  },

  buttonPickImage: {
    backgroundColor: "#FACC15", 
    paddingVertical: 10,
    borderRadius: 20,
    paddingHorizontal: 10
  },

  imagePreview: {
    width: 190,
    height: 200,
    borderRadius: 20,
    alignSelf: 'center',
    resizeMode: 'cover'
  },

  selectPosition: {
    paddingVertical: 20,
    borderRadius: 20,
    paddingHorizontal: 10
  },

  selectDepartment: {
    paddingVertical: 20,
    borderRadius: 20,
    paddingHorizontal: 10

  },

  textError: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 12
  },

  buttonOpenHistory: {
    paddingVertical: 20,
    backgroundColor:  "#F87171",
    paddingHorizontal: 10,
    borderRadius: 20 
  },

  modalHistoryContainer: {
    borderRadius: 20,
    flex: 1,
    gap: 10,
    marginTop: 100
   
  
    
    
    


  },

  modalHistoryCard: {
    height: 600,
    width: "100%",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 24,
    gap: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0 ,height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 0,
    
    
   

  },

  historyEmployeeOutput: {
    

  },

  textEmployeeHistory: {
    textAlign: 'left',
    fontSize: 14,
    fontStyle: 'italic'
  },

  buttonCloseModal: {
    paddingVertical: 10,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,

  },

  buttonDeleteEmployee: {
    
  },

  buttonScrolltoTop: {
    width: '35%',
    backgroundColor: "#F8F9FB",
    borderRadius: 20,
    alignSelf: 'center'

  },

  textScrolltoTop: {
    fontWeight: 'bold',
    fontSize: 16

  },

  buttonUpdate: {
    

  },

  textButtonUpdate: {
    color: "#3B82F6", 
    textAlign: 'center',
    fontSize: 20,
    fontWeight:'bold'
  },

  modalContainerUpdateEmployee: {
    flex: 1,
    gap: 10,
    borderRadius: 20

  },

  modalCardUpdateEmployee: {
    width: "100%",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 24,
    gap: 15,
    
    shadowColor: "#000",
    shadowOffset: { width: 0 ,height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 0,
    alignSelf: "center",

  },

  photoContainerUpdate: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10
    
  },

  buttonTakeEditPhoto: {
    width: '50%',
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#FACC15",
    borderRadius: 20

  },

  buttonPickEditImage: {
    width: '50%',
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#3B82F6",
    borderRadius: 20

  },

  buttonEditEmployee: {
    paddingVertical: 10,
    backgroundColor: "#3B82F6", 
    borderRadius: 20

  },

  textButtonSaveInformation: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20
    
  },

  buttonUpdateHistory: {
    backgroundColor: "#22C55E",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  containerUpdateHistory: {
    borderRadius: 20,
    flex: 1,
    gap: 10,
    marginTop: 100


  },

  modalCardUpdateHistory: {
    height: 600,
    width: "100%",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 24,
    gap: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0 ,height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 0,

  },

  textTitleUpdateHistory: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold'

  },

  outputContainerUpdateHistory: {

  },

  textOutputUpdated: {
    fontSize: 16,
    fontWeight: 'bold',

  },

  buttonCloseUpdateHistory: {
    backgroundColor: "#22C55E",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    justifyContent: 'flex-end'
  
},

buttonDeleteEmployeeHistory: {

},






})