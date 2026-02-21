import React, {useEffect, useState, useCallback} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {Text, View, ScrollView, StyleSheet, Button, FlatList, useWindowDimensions, Alert, TextInput, TouchableOpacity} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { visitorData } from '../data/visitors_log';
import { router } from 'expo-router';

export default function HomePage() {

    const [searchText, setSearchText] = useState('');
    const [visitors, setVisitors] = useState([]);

    useFocusEffect(
        useCallback(() => {
            setVisitors([...visitorData]);
        }, [])
    );

    const [purpose, setPurpose] = useState('');
    const [department, setDepartment] = useState('');
    const [statusBadge, setStatusBadge] = useState('');

    const {width, height} = useWindowDimensions();
    const isPortrait = height > width;

    
    const checkOut = (visitorId) => {   
        const index = visitorData.findIndex(v => v.id === visitorId);

        if (index !== -1) {
            visitorData[index] = {
                ...visitorData[index],   // keep unchanged fields
                statusBadge: 'Green',   
                CheckOutTime: new Date().toLocaleTimeString()
            };
        }

        setVisitors([...visitorData]);
    };


    return (
        <View style={{flex: 1,}}>
        <ScrollView style={[styles.container, isPortrait ? {} : {marginBottom: 0, marginRight: 50}]}>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                <Text style={styles.count}>{visitorData.length}</Text>
                <Text style={styles.heading}>Today's visitors</Text>
            </View>
            <View style={styles.filter}>
                <View style={styles.picker}>
                    <Picker 
                        selectedValue={purpose}
                        onValueChange={(itemValue) => setPurpose(itemValue)}
                    >
                        <Picker.Item label="Select Purpose" value="" enabled={false} style={{color: 'grey'}}/>
                        <Picker.Item label="Official Meeting" value="Official Meeting" />
                        <Picker.Item label="Interview" value="Interview" />
                        <Picker.Item label="Delivery" value="Delivery" />
                    </Picker>                    
                </View>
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
                <View style={styles.picker}>
                    <Picker 
                        selectedValue={statusBadge}
                        onValueChange={(itemValue) => setStatusBadge(itemValue)}
                    >
                        <Picker.Item label="Select Check status" value="" enabled={false} style={{color: 'grey'}}/>
                        <Picker.Item label="Checked In" value="Red" />
                        <Picker.Item label="Checked Out" value="Green" />
                    </Picker>                    
                </View>
                <View style={styles.picker}>
                    <Picker 
                        selectedValue={statusBadge}
                        onValueChange={(itemValue) => setStatusBadge(itemValue)}
                    >
                        <Picker.Item label="Select Time Range" value="" enabled={false} style={{color: 'grey'}}/>
                        <Picker.Item label="From" value="Red" />
                        <Picker.Item label="To" value="Green" />
                    </Picker>                    
                </View>
            </View>
            <View>
            <TextInput style={styles.searchBox}
                placeholder="Search by name/ mobile no./ GatePass ID..."
                value={searchText}
                onChangeText={(searchText) => {
                    setSearchText(searchText);
                    if(searchText.length >= 2) {
                        const filteredVisitors = visitorData.filter(visitor => 
                            visitor.fullName.toLowerCase().includes(searchText.toLowerCase()) ||
                            visitor.mobileNumber.includes(searchText) ||
                            visitor.gatePassID.toLowerCase().includes(searchText.toLowerCase())
                        );
                        setVisitors(filteredVisitors);
                    }
                    else {
                        setVisitors([...visitorData]);
                    }
                }}
            />
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10}}>
            <Button 
                onPress={() => {
                    const filteredVisitors = visitorData.filter(visitor => 
                        (purpose ? visitor.purpose === purpose : true) &&
                        (department ? visitor.department === department : true) &&
                        (statusBadge ? visitor.statusBadge === statusBadge : true)
                    );
                    setVisitors(filteredVisitors);
                }}
                title="Search Info"
            />
            <Button 
                onPress={() => {
                    setVisitors([...visitorData]);
                    setSearchText('');
                    setPurpose('');
                    setDepartment('');
                    setStatusBadge('');
                }}
                title="Clear Search"
            />
            </View>
            <View style={{flex: 1, backgroundColor: 'powderblue', marginBottom: 20}}>
                <FlatList
                    data={visitors}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => 
                        <View style={[styles.visitor, item.statusBadge === 'Red' ? {backgroundColor: '#ff6b6b57'} : {backgroundColor: '#51cf664c'}]}>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                            <View style={{marginLeft: 25}}>
                                <Text style={{fontWeight: 'bold'}}>Name: {item.fullName}</Text>
                                {isPortrait && (
                                    <View>
                                    <Text style={{fontWeight: 'bold'}}>Mobile number: {item.mobileNumber}</Text>
                                    <Text style={{fontWeight: 'bold'}}>Purpose: {item.purpose}</Text>
                                    <Text style={{fontWeight: 'bold'}}>Department: {item.department}</Text>
                                    <Text style={{fontWeight: 'bold'}}>Status of Badge: {item.statusBadge}</Text>
                                    </View>
                                )}
                                <Text style={{fontWeight: 'bold'}}>Gate Pass ID: {item.gatePassID}</Text>
                            </View>
                            <View style={[styles.editButton, {marginRight: !isPortrait ? 50 : 0}]}>
                                {!isPortrait && (
                                    <View style={{flexDirection: 'row', alignItems: 'center',}}>
                                    <View style={{marginRight: 10}}>
                                    <Button
                                        title="Edit Details"
                                        onPress={() =>
                                            router.push({
                                            pathname: '/editVisitor',
                                            params: { id: item.id }
                                        })}
                                    />
                                    </View>
                                    <View>
                                    <Button
                                        title="Mark Check-Out"
                                        onPress={ () => { checkOut(item.id) }}
                                        disabled={item.statusBadge === 'Green'}
                                    />
                                    </View>
                                    </View>
                                )}
                            </View>
                            </View>
                        </View>
                    }
                />
            </View>
        </ScrollView>
                <View style={{marginVertical: 0}}>
                    {(!isPortrait && 
                        <TouchableOpacity style={styles.addButton}
                            onPress={() => router.push('/addVisitor')}
                        >
                            <Text style={{fontSize: 30, fontWeight: 'bold', textAlign: 'center', color: '#4e7d96'}}>+</Text>
                        </TouchableOpacity>
                    )}
                </View>
        </View>
)};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4e7d96',
        padding: 8,
        marginBottom: 50,
    },

    count: {
        marginTop: 30,
        marginBottom: 10,
        marginHorizontal: 10,
        backgroundColor: 'white',
        color: '#4e7d96',
        fontSize: 30,
        fontWeight: 'bold',
        borderRadius: 10,
        paddingHorizontal: 10,
    },

    heading: {
        color: 'white',
        marginTop: 30,
        marginBottom: 10,
        marginHorizontal: 10,
        fontSize: 30,
        textAlign: 'center',
        fontWeight: 'bold',
        textAlign: 'center',
    },

    filter: {
        flexDirection: 'row', 
        flexWrap: 'wrap',
        justifyContent: 'space-between', 
        marginBottom: 10
    },

    picker: {
        height: 50,
        width: '50%',
        borderRadius: 10, 
        borderColor: 'grey', 
        borderWidth: 2, 
        backgroundColor: 'white',
    },

    searchBox: {
        backgroundColor: 'white',
        marginHorizontal: 10,
        marginVertical: 10,
        paddingLeft: 10,
        borderRadius: 10,
    },

    visitor: {
        backgroundColor: 'beige',
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'brown',
        margin: 5,
        paddingVertical: 10,
        paddingLeft: 15,
    },

    editButton: {
        marginTop: 10,
        marginRight: 10,
        alignSelf: 'flex-start',
    },

    addButton: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        right: 50,
        bottom: 50,
        backgroundColor: 'white',
        borderRadius: 15,
        width: 50,
        height: 50,
        elevation: 20,
    },

});

