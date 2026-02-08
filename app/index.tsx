import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MusicPlayerScreen() {

  const handleAlertPress = () => {
    Alert.alert("Alert Button pressed");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Album Art Section */}
        <View style={styles.albumArtContainer}>
          <Image 
            source={require("../assets/images/album-art.jpg")}
            style={styles.albumArt} 
          />
        </View>

        {/* Song Info */}
        <View style={styles.songInfo}>
          <View>
            <Text style={styles.songTitle}>love nwantiti (ah ah ah)</Text>
            <Text style={styles.artistName}>CKay</Text>
          </View>
          <Ionicons name="star-outline" size={28} color="white" />
        </View>

        {/* Progress Bar (Mockup) */}
        <View style={styles.progressBarBg}>
          <View style={styles.progressFill} />
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>0:02</Text>
          <Text style={styles.timeText}>-2:24</Text>
        </View>

        {/* Playback Controls */}
        <View style={styles.controls}>
          <Ionicons name="play-back" size={40} color="white" />
          <Ionicons name="pause" size={60} color="white" />
          <Ionicons name="play-forward" size={40} color="white" />
        </View>

      </View>

      {/* Requirement: Alert Button at the bottom */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity style={styles.alertButton} onPress={handleAlertPress}>
          <Text style={styles.alertButtonText}>Alert</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#113537', // Matches the dark teal/blue in your screenshot
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  albumArtContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  albumArt: {
    width: 320,
    height: 320,
    borderRadius: 15,
  },
  songInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  songTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  artistName: {
    color: '#ccc',
    fontSize: 18,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: '#555',
    borderRadius: 2,
    width: '100%',
  },
  progressFill: {
    height: 4,
    backgroundColor: 'white',
    borderRadius: 2,
    width: '10%', // Progress mockup
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeText: {
    color: '#ccc',
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 40,
  },
  bottomButtonContainer: {
    padding: 20,
    alignItems: 'center',
  },
  alertButton: {
    backgroundColor: '#1DB954', // Spotify green for aesthetic
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  alertButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});