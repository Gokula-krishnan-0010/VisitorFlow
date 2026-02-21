import React, { useState } from 'react';
import {Text, View, ScrollView, StyleSheet, Button, useWindowDimensions, TextInput, Alert} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { visitorData } from '../data/visitors_log';
import { router } from 'expo-router';


export default function AddVisitor() {

    const {width, height} =  useWindowDimensions();
    const isPortrait = height > width;

    const [fullName, setFullName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [purpose, setPurpose] = useState('');
    const [department, setDepartment] = useState('');
    const [personMeeting, setPersonMeeting] = useState('');
    const [gatePassID, setGatePassID] = useState('');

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

        addVisitorInfo();
        router.back();
    };


    const addVisitorInfo = () => {   
        const newEntry = {
            id: visitorData.length + 1,
            fullName: fullName,
            mobileNumber: mobileNumber,
            purpose: purpose,
            department: department,
            personMeeting: personMeeting,
            statusBadge: 'Red',
            gatePassID: gatePassID,
            CheckInTime: new Date().toLocaleTimeString(),
            CheckOutTime: null
        };
        visitorData.push(newEntry);
    };

    return (
        <ScrollView style={[styles.container, isPortrait ? {} : {marginBottom: 0, marginRight: 50}]}>
            <Text style={styles.heading}>Add Visitor Page</Text>
            <View style={{backgroundColor: 'powderblue', borderRadius: 10, padding: 10, margin: 10}}>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Name: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Enter full name"
                        value={fullName}
                        onChangeText={setFullName}
                    />
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Mobile Number: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Enter mobile number"
                        value={mobileNumber}
                        onChangeText={setMobileNumber}
                    />
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Purpose of Visit: </Text>
                    <View style={styles.picker}>
                        <Picker 
                            selectedValue={purpose}
                            onValueChange={(itemValue) => setPurpose(itemValue)}
                        >
                            <Picker.Item label="Select Purpose" value="" enabled={false} style={{color: 'grey'}}/>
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
                            selectedValue={department}
                            onValueChange={(itemValue) => setDepartment(itemValue)}
                        >
                            <Picker.Item label="Select Department" value="" enabled={false} style={{color: 'grey'}}/>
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
                        value={personMeeting}
                        onChangeText={setPersonMeeting}
                    />
                </View>
                <View style={{marginVertical: 5, flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={styles.label}>Gate Pass ID: </Text>
                    <TextInput style={styles.inputBox}
                        placeholder="Enter gate pass ID"
                        value={gatePassID}
                        onChangeText={setGatePassID}
                    />
                </View>
            </View>
            <View style={styles.submitButton}>
            <Button
                title="Submit"
                onPress={() => {
                    submitHandle();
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
        height: 40,
        borderRadius: 10, 
        borderColor: 'grey', 
        borderWidth: 2, 
        backgroundColor: 'white',
    },

    date: {
        fontSize: 15,
        marginLeft: 15,
        padding: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        borderColor: 'gray',
        borderWidth: 1,
    },

    submitButton: {
        flex: 1, 
        marginTop: 20,
        marginHorizontal: 100,
        marginBottom: 30,
    },
});

