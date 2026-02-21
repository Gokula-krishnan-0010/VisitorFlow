import React, { useState } from 'react';
import {Text, View, ScrollView, StyleSheet, Button, useWindowDimensions, TextInput, Alert} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, router } from 'expo-router';
import { visitorData } from '../data/visitors_log';


export default function editVisitor() {

    const {width, height} =  useWindowDimensions();
    const isPortrait = height > width;

    const { id } = useLocalSearchParams(); 
    const visitorId = Number(id); 
    const visitor = visitorData.find(v => v.id === visitorId);

    const [fullName, setFullName] = useState(visitor.fullName);
    const [mobileNumber, setMobileNumber] = useState(visitor.mobileNumber);
    const [purpose, setPurpose] = useState(visitor.purpose);
    const [department, setDepartment] = useState(visitor.department);
    const [personMeeting, setPersonMeeting] = useState(visitor.personMeeting);
    const [gatePassID, setGatePassID] = useState(visitor.gatePassID);

    const submitHandle = () => {
    
        if ( !fullName || !mobileNumber || !purpose || !department || !personMeeting ) {
            Alert.alert(
                'Validation Error',
                'All fields are mandatory',
                [{ text: 'OK' }],
                { cancelable: false }
            );
            return;
        }
    
        if (mobileNumber.length !== 10) {
            Alert.alert(
                'Validation Error',
                'Mobile number must be exactly 10 digits',
                [{ text: 'OK' }],
                { cancelable: false }
            );
            return;
        }
    
        for (let i = 0; i < mobileNumber.length; i++) {
            const ch = mobileNumber[i];
            if (ch < '0' || ch > '9') {
                Alert.alert(
                    'Validation Error',
                    'Mobile number must contain only digits',
                    [{ text: 'OK' }],
                    { cancelable: false }
                );
                return;
            }
        }
    
        const activeVisitorExists = visitorData.some(
            v =>
                v.fullName.toLowerCase() === fullName.toLowerCase() &&
                v.mobileNumber === mobileNumber &&
                v.CheckOutTime === null
        );
        if (activeVisitorExists) {
            Alert.alert(
                'Validation Error',
                'Visitor already checked in. Please check out before re-entry.',
                [{ text: 'OK' }],
                { cancelable: false }
            );
            return;
        }
    
        editVisitorInfo();
        router.back();
    };

    const editVisitorInfo = () => {   
        const index = visitorData.findIndex(v => v.id === visitorId);

        if (index !== -1) {
            visitorData[index] = {
                ...visitorData[index],   // keep unchanged fields
                fullName,
                mobileNumber,
                purpose,
                department,
                personMeeting
            };
        }
    };


    return (
        <ScrollView style={[styles.container, isPortrait ? {} : {marginBottom: 0, marginRight: 50}]}>
            <Text style={styles.heading}>Edit Visitor Page</Text>
            <View style={{backgroundColor: 'powderblue', borderRadius: 10, padding: 10, margin: 10}}>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Name: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Enter full name"
                        defaultValue={fullName}
                        value={fullName}
                        onChangeText={setFullName}
                    />
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Mobile Number: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Enter mobile number"
                        defaultValue={mobileNumber}
                        value={mobileNumber}
                        onChangeText={setMobileNumber}
                    />
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Purpose of Visit: </Text>
                    <View style={styles.picker}>
                        <Picker 
                            defaultValue={purpose}
                            selectedValue={purpose}
                            onValueChange={(itemValue) => setPurpose(itemValue)}
                        >
                            <Picker.Item label="Select Purpose" value="" enabled={false} />
                            <Picker.Item label="Official Meeting" value="Meeting" />
                            <Picker.Item label="Interview" value="Interview" />
                            <Picker.Item label="Delivery" value="Other" />
                        </Picker>
                    </View>
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Department: </Text>
                    <View style={styles.picker}>
                        <Picker 
                            defaultValue={department}
                            selectedValue={department}
                            onValueChange={(itemValue) => setDepartment(itemValue)}
                        >
                            <Picker.Item label="Select Department" value="" enabled={false} />
                            <Picker.Item label="HR" value="HR" />
                            <Picker.Item label="IT" value="IT" />
                            <Picker.Item label="Finance" value="Finance" />
                            <Picker.Item label="Logistics" value="Logistics" />
                        </Picker>
                    </View>
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Visiting person: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Visiting person"
                        defaultValue={personMeeting}
                        value={personMeeting}
                        onChangeText={setPersonMeeting}
                    />
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Visiting person: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Gate Pass ID"
                        defaultValue={gatePassID}
                        value={gatePassID}
                        editable={false}
                    />
                </View>
            </View>
            <View style={styles.submitButton}>
            <Button
                title="Edit Info"
                onPress={() => {
                    submitHandle();
                    router.back();
                }}
            />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4e7d96',
        padding: 8,
        marginBottom: 40,
    },

    heading: {
        color: 'white',
        marginTop: 30,
        marginBottom: 10,
        marginHorizontal: -10,
        fontSize: 30,
        textAlign: 'center',
        fontWeight: 'bold',
        textAlign: 'center',
    },

    label: {
        fontSize: 15, 
        fontWeight: 'bold',
        marginLeft: 15,
    },

    inputBox: {
        flex: 1,
        backgroundColor: 'white',
        marginHorizontal: 5,
        marginVertical: 5,
        paddingLeft: 10,
        textAlignVertical: 'center',
        borderRadius: 10,
        borderColor: 'grey',
        borderWidth: 2,
        elevation: 10,
    },

    picker: {
        flex: 1, 
        height: 50,
        borderRadius: 10, 
        borderColor: 'grey', 
        borderWidth: 2, 
        backgroundColor: 'white',
    },

    submitButton: {
        flex: 1, 
        marginTop: 20,
        marginHorizontal: 100,
        marginBottom: 30,
    },
});

