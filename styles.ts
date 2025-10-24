import { Platform, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  desktop: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  topBar: {
    // position: 'absolute', // No longer absolute
    // top: 0, // Handled by SafeAreaView
    left: 0,
    right: 0,
    height: 28,
    top: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
    alignItems: 'center',
    paddingHorizontal: 15,
    // zIndex: 100, // Handled by parent
  },
  topBarText: {
    color: 'white',
    fontSize: 14,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'Roboto',
  },
  statusIcons: {
    flexDirection: 'row',
  },
  dock: {
    position: 'absolute',
    left: 0,
    top: 0, // Below top bar
    bottom: 0,
    width: 60,

    backgroundColor: 'rgba(44, 43, 43, 0.5)',
    paddingVertical: 40,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 99,
  },
  dockIcon: {
    paddingVertical: 12,
  },
  desktopIcons: {
    position: 'absolute',
    top: 40,
    right: 10,
    alignItems: 'center',
  },
  desktopIcon: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconLabel: {
    color: 'white',
    marginTop: 5,
    fontSize: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  // Window Styles
  window: {
    position: 'absolute',
    width: 300,
    height: 250,
    minWidth: 200,
    minHeight: 150,
    backgroundColor: '#2b2b2b',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
    overflow: 'hidden',
  },
  windowHeader: {
    height: 30,
    backgroundColor: '#1e1e1e',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    cursor: 'move',
  },
  windowTitle: {
    color: '#ccc',
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  windowBody: {
    flex: 1,
  },
  // Terminal Styles
  terminalContainer: {
    flex: 1,
    backgroundColor: '#1e1e1e',
  },
  terminalContent: {
    flex: 1,
    padding: 8,
  },
  terminalText: {
    color: '#fff',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 5,
  },
  prompt: {
    color: '#4caf50',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12,
    padding: 0,
    marginLeft: 5,
  },
  // Files App Styles
  filesContainer: {
    flex: 1,
    padding: 10,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  fileText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 15,
  },
  // Mario Game Styles
  marioGameContainer: {
    flex: 1,
    backgroundColor: '#5c94fc', // Sky blue
    overflow: 'hidden',
  },
  marioGround: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 10,
    backgroundColor: '#e57c23', // Ground color
  },
  marioPlayer: {
    position: 'absolute',
    left: 50, // Player's fixed horizontal position
    width: 20,
    height: 20,
    backgroundColor: '#d92c28', // Mario's red color
  },
  marioObstacle: {
    position: 'absolute',
    bottom: 10, // On the ground
    width: 15,
    height: 30,
    backgroundColor: '#99540e', // Goomba brown
  },
  marioScore: {
    position: 'absolute',
    top: 5,
    right: 10,
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  marioGameOver: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Dock Stats
  statsContainer: {
    alignItems: 'center',
    paddingBottom: 10,
    width: '100%',
  },
  statText: {
    color: '#ccc',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statValue: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  statUnit: {
    color: '#aaa',
    fontSize: 8,
  },
  statSeparator: {
    height: 1,
    width: '60%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 8,
  },
});