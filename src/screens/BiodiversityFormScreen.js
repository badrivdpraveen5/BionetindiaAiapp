import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';

import {
  SafeAreaView as ContextSafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import styles from '../styles/BiodiversityForm.styles';

import { Ionicons } from '@expo/vector-icons';

import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

import {
  AudioModule,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
  useAudioPlayer,
  useAudioPlayerStatus,
  RecordingPresets,
} from 'expo-audio';

import { useNavigation } from '@react-navigation/native';

import { useOffline } from '../contexts/OfflineContext';

import { createBiodiversityEntry } from '../services/api';

import ViewShot, { captureRef } from 'react-native-view-shot';

const SafeAreaView = ContextSafeAreaView || RNSafeAreaView;

// ============================================================
// CONSTANTS
// ============================================================

const MAX_PHOTOS = 5;

const MAX_ACCEPTABLE_GPS_ACCURACY = 50;

const STAMP_WIDTH = 1080;

const STAMP_PANEL_HEIGHT = 205;

const CATEGORIES = [
  { key: 'flora', label: 'Flora', icon: 'leaf-outline' },
  { key: 'fauna', label: 'Fauna', icon: 'paw-outline' },
  { key: 'fungi', label: 'Fungi', icon: 'flower-outline' },
];

// ============================================================
// SCREEN
// ============================================================

const BiodiversityFormScreen = ({ isTabScreen = false }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const { isOffline, saveOfflineEntry } = useOffline();

  // ==========================================================
  // FORM DATA
  // ==========================================================

  const [formData, setFormData] = useState({
    commonName: '',
    scientificName: '',
    localName: '',
    category: 'flora',
    habitat: '',
    description: '',
    uses: '',
  });

  // ==========================================================
  // PHOTOS
  // ==========================================================

  const [photos, setPhotos] = useState([]);

  // ==========================================================
  // LOCATION
  // ==========================================================

  const [location, setLocation] = useState(null);

  const [locationLoading, setLocationLoading] = useState(false);

  // ==========================================================
  // SUBMIT
  // ==========================================================

  const [loading, setLoading] = useState(false);

  // ==========================================================
  // PHOTO STAMPING
  // ==========================================================

  const stampRef = useRef(null);

  const [stampData, setStampData] = useState(null);

  const [stampSize, setStampSize] = useState({
    width: STAMP_WIDTH,
    height: 810,
  });

  const [stampLoading, setStampLoading] = useState(false);

  // ==========================================================
  // AUDIO RECORDING & PLAYBACK
  // ==========================================================

  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const recorderState = useAudioRecorderState(audioRecorder);

  const [audioUri, setAudioUri] = useState(null);

  const audioPlayer = useAudioPlayer(audioUri);

  const playerStatus = useAudioPlayerStatus(audioPlayer);

  // ==========================================================
  // INITIAL PERMISSION & CLEANUP
  // ==========================================================

  useEffect(() => {
    requestPermissions();

    return () => {
      try {
        audioPlayer?.pause?.();
      } catch (error) {
        console.log('AUDIO CLEANUP ERROR =>', error);
      }
    };
  }, [audioPlayer]);

  // ==========================================================
  // REQUEST PERMISSIONS
  // ==========================================================

  const requestPermissions = async () => {
    try {
      // Permissions are requested when the user uses the corresponding feature.
      console.log('Biodiversity form initialized');
    } catch (error) {
      console.log('PERMISSION ERROR =>', error);
    }
  };

  // ==========================================================
  // UPDATE FIELD
  // ==========================================================

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ==========================================================
  // FORMAT LOCATION ADDRESS
  // ==========================================================

  const formatLocationAddress = (place) => {
    if (!place) {
      return 'Location unavailable';
    }

    const parts = [
      place.name,
      place.district,
      place.city,
      place.subregion,
      place.region,
    ];

    const cleanedParts = [];

    parts.forEach((item) => {
      if (!item) {
        return;
      }

      const value = String(item).trim();

      if (!value) {
        return;
      }

      if (
        !cleanedParts.some(
          (existing) => existing.toLowerCase() === value.toLowerCase()
        )
      ) {
        cleanedParts.push(value);
      }
    });

    return cleanedParts.join(', ') || 'Location address unavailable';
  };

  // ==========================================================
  // CAPTURE CURRENT LOCATION
  // ==========================================================

  const getCurrentLocation = async () => {
    try {
      setLocationLoading(true);

      const permission = await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Location permission is required to capture the biodiversity location.'
        );
        return;
      }

      const servicesEnabled = await Location.hasServicesEnabledAsync();

      if (!servicesEnabled) {
        Alert.alert(
          'Location Disabled',
          'Please enable GPS/location services and try again.'
        );
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const latitude = currentLocation.coords.latitude;
      const longitude = currentLocation.coords.longitude;
      const accuracy = currentLocation.coords.accuracy || 0;

      // ======================================================
      // REVERSE GEOCODING
      // ======================================================

      let locationAddress = 'Address unavailable';

      try {
        const addresses = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (addresses && addresses.length > 0) {
          locationAddress = formatLocationAddress(addresses[0]);
        }
      } catch (geocodeError) {
        console.log('REVERSE GEOCODE ERROR =>', geocodeError);
        locationAddress = 'Address unavailable';
      }

      const locationData = {
        latitude,
        longitude,
        accuracy,
        address: locationAddress,
      };

      setLocation(locationData);

      // ======================================================
      // GPS ACCURACY MESSAGE
      // ======================================================

      let accuracyMessage = 'GPS location captured successfully.';

      if (accuracy > MAX_ACCEPTABLE_GPS_ACCURACY) {
        accuracyMessage = `GPS accuracy is approximately ${Math.round(
          accuracy
        )} meters. Consider capturing the location again in an open area.`;
      }

      Alert.alert(
        'Location Captured',
        `${locationAddress}\n\nGPS Accuracy: ${Math.round(
          accuracy
        )} meters\n\n${accuracyMessage}`
      );
    } catch (error) {
      console.log('LOCATION ERROR =>', error);

      Alert.alert(
        'Location Error',
        'Unable to get your current location. Please check GPS and try again.'
      );
    } finally {
      setLocationLoading(false);
    }
  };

  // ==========================================================
  // VALIDATE BEFORE PHOTO
  // ==========================================================

  const validatePhotoRequirements = () => {
    if (!formData.commonName.trim()) {
      Alert.alert(
        'Required',
        'Please enter the Common Name before capturing a biodiversity photo.'
      );
      return false;
    }

    if (!location) {
      Alert.alert(
        'Location Required',
        'Please capture the current location before taking a geo-stamped photo.'
      );
      return false;
    }

    return true;
  };

  // ==========================================================
  // GET PHOTO SIZE
  // ==========================================================

  const calculateStampSize = (uri) => {
    return new Promise((resolve) => {
      Image.getSize(
        uri,
        (width, height) => {
          if (!width || !height) {
            setStampSize({
              width: STAMP_WIDTH,
              height: 810,
            });
            resolve();
            return;
          }

          const imageHeight = Math.round(STAMP_WIDTH * (height / width));

          setStampSize({
            width: STAMP_WIDTH,
            height: imageHeight,
          });

          resolve();
        },
        (error) => {
          console.log('IMAGE SIZE ERROR =>', error);
          setStampSize({
            width: STAMP_WIDTH,
            height: 810,
          });
          resolve();
        }
      );
    });
  };

  // ==========================================================
  // CREATE GEO-STAMPED IMAGE
  // ==========================================================

  const createGeoStampedImage = async (imageUri) => {
    try {
      if (!imageUri) {
        return null;
      }

      if (!location) {
        Alert.alert(
          'Location Required',
          'Please capture location before creating the geo-stamped image.'
        );
        return null;
      }

      setStampLoading(true);

      await calculateStampSize(imageUri);

      const stampPayload = {
        imageUri,
        commonName: formData.commonName.trim(),
        scientificName: formData.scientificName.trim(),
        category:
          formData.category?.charAt(0).toUpperCase() +
          formData.category?.slice(1),
        address: location.address || 'Location unavailable',
        coords: `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`,
      };

      setStampData(stampPayload);

      await new Promise((resolve) => setTimeout(resolve, 500));

      if (!stampRef.current) {
        throw new Error('Geo stamp view is not ready.');
      }

      const stampedUri = await captureRef(stampRef.current, {
        format: 'jpg',
        quality: 0.85,
        result: 'tmpfile',
      });

      setStampData(null);
      setStampLoading(false);

      return stampedUri;
    } catch (error) {
      console.log('GEO STAMP ERROR =>', error);
      setStampData(null);
      setStampLoading(false);

      Alert.alert(
        'Photo Error',
        'Unable to create the geo-stamped photo. Please try again.'
      );

      return null;
    }
  };

  // ==========================================================
  // TAKE PHOTO
  // ==========================================================

  const takePhoto = async () => {
    try {
      if (photos.length >= MAX_PHOTOS) {
        Alert.alert(
          'Photo Limit',
          `You can add a maximum of ${MAX_PHOTOS} photos.`
        );
        return;
      }

      if (!validatePhotoRequirements()) {
        return;
      }

      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Camera permission is required to take a photo.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const originalUri = result.assets[0].uri;

      const stampedUri = await createGeoStampedImage(originalUri);

      if (!stampedUri) {
        return;
      }

      setPhotos((prev) => [...prev, stampedUri]);

      Alert.alert(
        'Photo Added',
        'Geo-stamped biodiversity photo has been added successfully.'
      );
    } catch (error) {
      console.log('CAMERA ERROR =>', error);
      Alert.alert('Error', 'Unable to open camera.');
    }
  };

  // ==========================================================
  // PICK IMAGE FROM GALLERY
  // ==========================================================

  const pickImage = async () => {
    try {
      if (!validatePhotoRequirements()) {
        return;
      }

      const remaining = MAX_PHOTOS - photos.length;

      if (remaining <= 0) {
        Alert.alert(
          'Photo Limit',
          `You can add a maximum of ${MAX_PHOTOS} photos.`
        );
        return;
      }

      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Gallery permission is required to select photos.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: remaining,
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const stampedPhotos = [];

      for (const asset of result.assets) {
        if (stampedPhotos.length >= remaining) {
          break;
        }

        const stampedUri = await createGeoStampedImage(asset.uri);

        if (stampedUri) {
          stampedPhotos.push(stampedUri);
        }
      }

      if (stampedPhotos.length > 0) {
        setPhotos((prev) => [...prev, ...stampedPhotos]);

        Alert.alert(
          'Photos Added',
          `${stampedPhotos.length} geo-stamped photo${
            stampedPhotos.length > 1 ? 's' : ''
          } added successfully.`
        );
      }
    } catch (error) {
      console.log('IMAGE PICKER ERROR =>', error);
      Alert.alert('Error', 'Unable to select images.');
    }
  };

  // ==========================================================
  // REMOVE PHOTO
  // ==========================================================

  const removePhoto = (index) => {
    Alert.alert('Remove Photo', 'Do you want to remove this photo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          setPhotos((prev) => prev.filter((_, i) => i !== index));
        },
      },
    ]);
  };

  // ==========================================================
  // START AUDIO RECORDING
  // ==========================================================

  const startRecording = async () => {
    try {
      const permission = await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Microphone permission is required to record audio.'
        );
        return;
      }

      audioPlayer?.pause?.();
      setAudioUri(null);

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await audioRecorder.prepareToRecordAsync(RecordingPresets.HIGH_QUALITY);
      audioRecorder.record();

      console.log('AUDIO RECORDING STARTED');
    } catch (error) {
      console.log('START RECORDING ERROR =>', error);
      Alert.alert('Error', 'Failed to start audio recording.');
    }
  };

  // ==========================================================
  // STOP AUDIO RECORDING
  // ==========================================================

  const stopRecording = async () => {
    try {
      await audioRecorder.stop();
      const recordedUri = audioRecorder.uri;
      setAudioUri(recordedUri || null);
      console.log('AUDIO URI =>', recordedUri);

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      });

      Alert.alert('Recording Saved', 'Audio recording has been saved successfully.');
    } catch (error) {
      console.log('STOP RECORDING ERROR =>', error);
      Alert.alert('Error', 'Failed to stop audio recording.');
    }
  };

  // ==========================================================
  // PLAY / PAUSE AUDIO NOTE
  // ==========================================================

  const togglePlayAudio = async () => {
    try {
      if (!audioUri || !audioPlayer) {
        return;
      }

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      });

      if (playerStatus?.playing) {
        audioPlayer.pause();
      } else {
        if (
          playerStatus?.duration > 0 &&
          playerStatus?.currentTime >= playerStatus?.duration - 0.1
        ) {
          await audioPlayer.seekTo(0);
        }
        audioPlayer.play();
      }
    } catch (error) {
      console.log('AUDIO PLAYBACK ERROR =>', error);
      Alert.alert('Playback Error', 'Unable to play the recorded audio note.');
    }
  };

  // ==========================================================
  // REMOVE AUDIO NOTE
  // ==========================================================

  const removeAudio = () => {
    Alert.alert('Remove Audio', 'Do you want to remove this audio note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          try {
            audioPlayer?.pause?.();
          } catch (error) {
            console.log('PAUSE ON REMOVE ERROR =>', error);
          }
          setAudioUri(null);
        },
      },
    ]);
  };

  // ==========================================================
  // FORMAT AUDIO TIME
  // ==========================================================

  const formatSeconds = (seconds = 0) => {
    const total = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // ==========================================================
  // BUILD ENTRY PAYLOAD
  // ==========================================================

  const buildEntryPayload = () => {
    const category =
      formData.category?.charAt(0).toUpperCase() + formData.category?.slice(1);

    return {
      commonName: formData.commonName.trim(),
      scientificName: formData.scientificName.trim(),
      localName: formData.localName.trim(),
      category,
      habitat: formData.habitat.trim(),
      description: formData.description.trim(),
      uses: formData.uses.trim(),
      gramPanchayat: 'Hatia Ranchi',
      location: {
        type: 'Point',
        coordinates: [location.longitude, location.latitude],
      },
      locationAccuracy: location.accuracy || 0,
      locationAddress: location.address || '',
      photos,
      audioUri: audioUri || null,
      timestamp: new Date().toISOString(),
    };
  };

  // ==========================================================
  // SUBMIT
  // ==========================================================

  const handleSubmit = async () => {
    try {
      audioPlayer?.pause?.();

      if (!formData.commonName.trim()) {
        Alert.alert('Required', 'Please enter the common name.');
        return;
      }

      if (!location) {
        Alert.alert(
          'Location Required',
          'Please capture your current location before submitting.'
        );
        return;
      }

      if (!photos.length) {
        Alert.alert(
          'Photo Required',
          'Please capture at least one biodiversity photo.'
        );
        return;
      }

      if (location.accuracy > MAX_ACCEPTABLE_GPS_ACCURACY) {
        Alert.alert(
          'Low GPS Accuracy',
          `Current GPS accuracy is approximately ${Math.round(
            location.accuracy
          )} meters.\n\nPlease recapture the location in an open area for better accuracy.`,
          [
            { text: 'Submit Anyway', onPress: () => submitEntry() },
            { text: 'Recapture', style: 'cancel' },
          ]
        );
        return;
      }

      await submitEntry();
    } catch (error) {
      console.log('SUBMIT ERROR =>', error);
    }
  };

  // ==========================================================
  // ACTUAL SUBMISSION
  // ==========================================================

  const submitEntry = async () => {
    try {
      setLoading(true);

      const entry = buildEntryPayload();
      console.log('BIODIVERSITY ENTRY =>', entry);

      if (isOffline) {
        await saveOfflineEntry(entry);

        Alert.alert(
          'Saved Offline',
          'Your biodiversity entry has been saved locally and will be synchronized when internet connection is restored.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
        return;
      }

      const response = await createBiodiversityEntry(entry);
      console.log('CREATE BIODIVERSITY RESPONSE =>', response);

      Alert.alert('Success', 'Biodiversity entry submitted successfully.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.log('API SUBMIT ERROR =>', error);

      try {
        const offlineEntry = buildEntryPayload();
        await saveOfflineEntry(offlineEntry);

        Alert.alert(
          'Saved Offline',
          'Network submission failed, so the entry was saved locally and will be synchronized when internet connection is restored.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } catch (offlineError) {
        console.log('OFFLINE SAVE ERROR =>', offlineError);
        Alert.alert('Error', 'Unable to save the biodiversity entry.');
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // CATEGORY COLOR
  // ==========================================================

  const getCategoryColor = (value) => {
    if (value === 'flora') return '#4CAF50';
    if (value === 'fauna') return '#3F51B5';
    if (value === 'fungi') return '#FF9800';
    return '#757575';
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  const isRecording = Boolean(recorderState?.isRecording);
  const isPlaying = Boolean(playerStatus?.playing);
  const bottomInset = insets?.bottom || 0;
  const safeEdges = isTabScreen
    ? ['left', 'right']
    : ['left', 'right', 'bottom'];

  return (
    <SafeAreaView style={styles.container} edges={safeEdges}>
      {/* OFFSCREEN GEO-STAMP VIEWSHOT */}
      {stampData && (
        <View style={styles.offscreenStampContainer} pointerEvents="none">
          <ViewShot
            ref={stampRef}
            options={{ format: 'jpg', quality: 0.85 }}
            style={{
              width: stampSize.width,
              height: stampSize.height + STAMP_PANEL_HEIGHT,
              backgroundColor: '#FFFFFF',
            }}
          >
            <Image
              source={{ uri: stampData.imageUri }}
              style={{
                width: stampSize.width,
                height: stampSize.height,
              }}
              resizeMode="cover"
            />
            <View style={styles.stampPanel}>
              <Text style={styles.stampTitle} numberOfLines={1}>
                {stampData.commonName}
                {stampData.scientificName
                  ? ` (${stampData.scientificName})`
                  : ''}
              </Text>
              <Text style={styles.stampMeta} numberOfLines={1}>
                Category: {stampData.category} • {stampData.coords}
              </Text>
              <Text style={styles.stampAddress} numberOfLines={2}>
                {stampData.address}
              </Text>
            </View>
          </ViewShot>
        </View>
      )}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: isTabScreen ? 24 : Math.max(24, bottomInset + 16),
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {isOffline && (
          <View style={styles.offlineNotice}>
            <Ionicons name="cloud-offline-outline" size={20} color="#E65100" />
            <View style={styles.offlineContent}>
              <Text style={styles.offlineTitle}>Offline Mode Active</Text>
              <Text style={styles.offlineText}>
                Entries will be saved on this device and synced once you are
                back online.
              </Text>
            </View>
          </View>
        )}

        {/* SPECIES DETAILS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Species Information</Text>

          <Text style={styles.label}>Common Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Neem, Peepal, Indian Roller"
            placeholderTextColor="#9CA3AF"
            value={formData.commonName}
            onChangeText={(text) => updateField('commonName', text)}
          />

          <Text style={styles.label}>Scientific Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Azadirachta indica"
            placeholderTextColor="#9CA3AF"
            value={formData.scientificName}
            onChangeText={(text) => updateField('scientificName', text)}
          />

          <Text style={styles.label}>Local Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Local / regional name"
            placeholderTextColor="#9CA3AF"
            value={formData.localName}
            onChangeText={(text) => updateField('localName', text)}
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryContainer}>
            {CATEGORIES.map((cat) => {
              const active = formData.category === cat.key;
              const accent = getCategoryColor(cat.key);

              return (
                <TouchableOpacity
                  key={cat.key}
                  style={[
                    styles.categoryButton,
                    active && {
                      borderColor: accent,
                      backgroundColor: `${accent}15`,
                    },
                  ]}
                  onPress={() => updateField('category', cat.key)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={cat.icon}
                    size={18}
                    color={active ? accent : '#555555'}
                  />
                  <Text
                    style={[
                      styles.categoryText,
                      active && { color: accent, fontWeight: '700' },
                    ]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Habitat</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Forest edge, farmland, wetland"
            placeholderTextColor="#9CA3AF"
            value={formData.habitat}
            onChangeText={(text) => updateField('habitat', text)}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.multilineInput]}
            placeholder="Describe appearance, behavior, or surroundings..."
            placeholderTextColor="#9CA3AF"
            multiline
            value={formData.description}
            onChangeText={(text) => updateField('description', text)}
          />

          <Text style={styles.label}>Traditional / Local Uses</Text>
          <TextInput
            style={[styles.input, styles.multilineInput]}
            placeholder="Medicinal, agricultural, cultural, or other uses..."
            placeholderTextColor="#9CA3AF"
            multiline
            value={formData.uses}
            onChangeText={(text) => updateField('uses', text)}
          />
        </View>

        {/* LOCATION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>GPS Location *</Text>

          <TouchableOpacity
            style={styles.locationButton}
            onPress={getCurrentLocation}
            disabled={locationLoading}
            activeOpacity={0.85}
          >
            {locationLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="locate-outline" size={20} color="#FFFFFF" />
                <Text style={styles.locationButtonText}>
                  {location ? 'Recapture Location' : 'Capture Current Location'}
                </Text>
              </>
            )}
          </TouchableOpacity>

          {location && (
            <View style={styles.locationCard}>
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={18} color="#00695C" />
                <Text style={styles.locationText}>{location.address}</Text>
              </View>
              <Text style={styles.locationText}>
                Lat: {location.latitude.toFixed(6)}, Lng:{' '}
                {location.longitude.toFixed(6)}
              </Text>
              <Text style={styles.accuracyText}>
                Accuracy: ~{Math.round(location.accuracy)} m
              </Text>
            </View>
          )}
        </View>

        {/* PHOTOS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Geo-Stamped Photos ({photos.length}/{MAX_PHOTOS}) *
          </Text>

          <View style={styles.photoButtons}>
            <TouchableOpacity
              style={[styles.photoButton, styles.cameraButton]}
              onPress={takePhoto}
              disabled={stampLoading}
              activeOpacity={0.8}
            >
              <Ionicons name="camera-outline" size={20} color="#3949AB" />
              <Text style={[styles.photoButtonText, { color: '#3949AB' }]}>
                Camera
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.photoButton, styles.galleryButton]}
              onPress={pickImage}
              disabled={stampLoading}
              activeOpacity={0.8}
            >
              <Ionicons name="images-outline" size={20} color="#5E35B1" />
              <Text style={[styles.photoButtonText, { color: '#5E35B1' }]}>
                Gallery
              </Text>
            </TouchableOpacity>
          </View>

          {stampLoading && (
            <View style={styles.stampProgressRow}>
              <ActivityIndicator size="small" color="#1B5E20" />
              <Text style={styles.stampProgressText}>
                Adding geo-stamp to photo...
              </Text>
            </View>
          )}

          {photos.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.photoList}
            >
              {photos.map((uri, index) => (
                <View key={`${uri}-${index}`} style={styles.photoWrapper}>
                  <Image source={{ uri }} style={styles.photo} />
                  <TouchableOpacity
                    style={styles.removePhoto}
                    onPress={() => removePhoto(index)}
                  >
                    <Ionicons name="close" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        {/* AUDIO NOTES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Audio Note (Optional)</Text>
          <Text style={styles.audioDescription}>
            Record spoken observations, local names, or traditional knowledge in
            the field.
          </Text>

          <TouchableOpacity
            style={[
              styles.audioButton,
              isRecording && styles.audioButtonRecording,
            ]}
            onPress={isRecording ? stopRecording : startRecording}
            activeOpacity={0.85}
          >
            <Ionicons
              name={isRecording ? 'stop-circle-outline' : 'mic-outline'}
              size={22}
              color="#FFFFFF"
            />
            <Text style={styles.audioButtonText}>
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </Text>
          </TouchableOpacity>

          {isRecording && (
            <View style={styles.recordingStatus}>
              <View style={styles.recordingDot} />
              <Text style={styles.recordingText}>Recording in progress...</Text>
            </View>
          )}

          {!isRecording && audioUri && (
            <View style={styles.audioSaved}>
              <View style={styles.audioSavedHeader}>
                <View style={styles.audioSavedInfo}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={18}
                    color="#EF6C00"
                  />
                  <Text style={styles.audioSavedText}>
                    Audio note attached ({formatSeconds(playerStatus?.currentTime)}
                    {playerStatus?.duration
                      ? ` / ${formatSeconds(playerStatus?.duration)}`
                      : ''}
                    )
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={removeAudio}
                  activeOpacity={0.7}
                  style={styles.audioRemoveButton}
                >
                  <Ionicons name="trash-outline" size={18} color="#D32F2F" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={togglePlayAudio}
                activeOpacity={0.8}
                style={styles.audioPlayButton}
              >
                <Ionicons
                  name={isPlaying ? 'pause-circle-outline' : 'play-circle-outline'}
                  size={20}
                  color="#EF6C00"
                />
                <Text style={styles.audioPlayButtonText}>
                  {isPlaying ? 'Pause Audio' : 'Listen to Audio'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        {/* SUBMIT */}
        <TouchableOpacity
          style={[
            styles.submitButton,
            (loading || stampLoading) && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={loading || stampLoading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <Ionicons
                name="checkmark-circle-outline"
                size={22}
                color="#FFFFFF"
              />
              <Text style={styles.submitText}>Submit Entry</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BiodiversityFormScreen;