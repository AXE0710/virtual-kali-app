import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    Alert,
    Dimensions,
    ImageBackground,
    Linking,
    PanResponder,
    SafeAreaView,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
// Expo's vector icons are perfect for this
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './styles';

// Get screen dimensions
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// --- Type Definitions for TypeScript ---
interface TerminalLine {
  text: string;
  type: 'info' | 'error' | 'command' | 'output';
}

interface WindowState {
  id: number; // Unique ID for the window
  type: 'terminal' | 'files' | 'game'; // Type of application in the window
  title: string;
  zIndex: number;
  initialPos: { x: number; y: number };
}

// --- 1. Reusable Terminal Component ---
const Terminal = () => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { text: 'Kali Linux Simulator v1.0. Type "help" for commands.', type: 'info' },
  ]);
  const [input, setInput] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  // Handle simulated commands
  const handleCommand = () => {
    const command = input.trim();
    let output: TerminalLine = { text: `command not found: ${command}`, type: 'error' };
    const newLines: TerminalLine[] = [
      ...lines,
      { text: `root@kali:~$ ${command}`, type: 'command' },
    ];

    // Fake command logic
    switch (command.toLowerCase()) {
      case 'help':
        output = { text: 'Available commands:\n  help    - Show this message\n  ls      - List files (simulated)\n  whoami  - Display current user\n  date    - Show current date\n  clear   - Clear the terminal', type: 'info' };
        break;
      case 'ls':
        output = { text: 'Documents/   Music/   Pictures/   README.md', type: 'output' };
        break;
      case 'whoami':
        output = { text: 'root', type: 'output' };
        break;
      case 'date':
        output = { text: new Date().toString(), type: 'output' };
        break;
      case '':
        output = { text: '', type: 'output' };
        break;
      case 'hack':
        output = { text: 'Access Denied: Unauthorized command.', type: 'error' };
        break;
      case 'sudo hack':
        output = { text: 'Hacking....', type: 'output' };
        setTimeout(() => {
            setLines(prevLines => [
                ...prevLines,
                { text: 'Secret Key is H@ck3d', type: 'info' }
            ]);
        }, 2000); 
        break;
      case 'clear':
        setLines([]);
        setInput('');
        return; // Exit early


    }

    setLines([...newLines, output]);
    setInput('');
    // Scroll to bottom
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 50);
  };

  return (
    <View style={styles.terminalContainer}>
      <ScrollView 
        style={styles.terminalContent} 
        ref={scrollViewRef}
      >
        {lines.map((line, index) => (
          <Text
            key={index}
            style={[
              styles.terminalText,
              line.type === 'info' && { color: '#87ceeb' },
              line.type === 'error' && { color: '#ff6b6b' },
              line.type === 'command' && { color: '#ffffff' },
              line.type === 'output' && { color: '#a9a9a9' },
            ]}
          >
            {line.text}
          </Text>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <Text style={styles.prompt}>root@kali:~$</Text>
        <TextInput
          style={styles.textInput}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleCommand}
          autoCapitalize="none"
          autoCorrect={false}
          selectionColor="#fff"
        />
      </View>
    </View>
  );
};

// --- 2. Reusable "Files" App Component ---
const fileSystem = {
  'Home': {
    type: 'folder',
    content: {
      'Documents': {
        type: 'folder',
        content: { 'passwords.txt': { type: 'file' }, 'hacked_accounts': { type: 'file' } },
      },
      'Music': { type: 'folder', content: { 'night_changes.mp3': { type: 'file' } } },
      'Blackmail_Vault': { type: 'folder', content: {} },
      'README.md': { type: 'file' },
    },
  },
};

const FilesApp = () => {
  const [currentPath, setCurrentPath] = useState(['Home']);

  const navigateTo = (folderName: string) => {
    setCurrentPath([...currentPath, folderName]);
  };

  const goBack = () => {
    if (currentPath.length > 1) {
      setCurrentPath(currentPath.slice(0, -1));
    }
  };

  const handleFilePress = (fileName: string) => {
    Alert.alert('Access Denied', `You do not have permission to open ${fileName}.`);
  };

  let currentDirectory = fileSystem;
  for (const part of currentPath) {
    currentDirectory = currentDirectory[part].content;
  }

  return (
    <ScrollView style={styles.filesContainer}>
      {currentPath.length > 1 && (
        <TouchableOpacity style={styles.fileRow} onPress={goBack}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          <Text style={[styles.fileText, { marginLeft: 10 }]}>Back</Text>
        </TouchableOpacity>
      )}
      {Object.entries(currentDirectory).map(([name, item]) => (
        <TouchableOpacity
          key={name}
          style={styles.fileRow}
          onPress={() => (item.type === 'folder' ? navigateTo(name) : handleFilePress(name))}>
          <MaterialCommunityIcons
            name={item.type === 'folder' ? 'folder' : 'file-document-outline'}
            size={24}
            color={item.type === 'folder' ? '#f0ad4e' : '#ccc'}
          />
          <Text style={styles.fileText}>{name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

// --- 3. Reusable "Mario" Game Component ---
const GAME_WIDTH = 280;
const GAME_HEIGHT = 200;
const PLAYER_SIZE = 20;
const OBSTACLE_WIDTH = 15;
const OBSTACLE_HEIGHT = 30;
const GRAVITY = 0.5;
const JUMP_FORCE = -8;
const GROUND_Y = GAME_HEIGHT - PLAYER_SIZE - 10;
const OBSTACLE_SPEED = 3;

const MarioGame = () => {
  const [playerY, setPlayerY] = useState(GROUND_Y);
  const [playerVelocity, setPlayerVelocity] = useState(0);
  const [obstacles, setObstacles] = useState<{ id: number; x: number }[]>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const gameLoopRef = useRef<number>();
  const frameCountRef = useRef(0);

  const resetGame = useCallback(() => {
    setPlayerY(GROUND_Y);
    setPlayerVelocity(0);
    setObstacles([{ id: Date.now(), x: GAME_WIDTH }]);
    setScore(0);
    setGameOver(false);
    frameCountRef.current = 0;
  }, []);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  useEffect(() => {
    const gameLoop = () => {
      if (gameOver) {
        cancelAnimationFrame(gameLoopRef.current!);
        return;
      }

      frameCountRef.current++;

      // Gravity
      let newVelocity = playerVelocity + GRAVITY;
      let newPlayerY = playerY + newVelocity;

      if (newPlayerY >= GROUND_Y) {
        newPlayerY = GROUND_Y;
        newVelocity = 0;
      }

      setPlayerVelocity(newVelocity);
      setPlayerY(newPlayerY);

      // Move and spawn obstacles
      setObstacles(prevObstacles => {
        const newObstacles = prevObstacles
          .map(o => ({ ...o, x: o.x - OBSTACLE_SPEED }))
          .filter(o => o.x > -OBSTACLE_WIDTH);

        // Spawn new obstacle
        if (frameCountRef.current % 90 === 0) {
          newObstacles.push({ id: Date.now(), x: GAME_WIDTH });
        }
        return newObstacles;
      });

      // Collision detection
      const playerRect = { x: 50, y: newPlayerY, width: PLAYER_SIZE, height: PLAYER_SIZE };
      for (const obstacle of obstacles) {
        const obstacleRect = { x: obstacle.x, y: GROUND_Y - (OBSTACLE_HEIGHT - PLAYER_SIZE), width: OBSTACLE_WIDTH, height: OBSTACLE_HEIGHT };
        if (playerRect.x < obstacleRect.x + obstacleRect.width &&
            playerRect.x + playerRect.width > obstacleRect.x &&
            playerRect.y < obstacleRect.y + obstacleRect.height &&
            playerRect.y + playerRect.height > obstacleRect.y) {
          setGameOver(true);
        }
      }

      setScore(s => s + 1);
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    if (!gameOver) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }

    return () => cancelAnimationFrame(gameLoopRef.current!);
  }, [gameOver, playerVelocity, playerY, obstacles]);

  const handleJump = () => {
    if (playerY === GROUND_Y && !gameOver) {
      setPlayerVelocity(JUMP_FORCE);
    } else if (gameOver) {
      resetGame();
    }
  };

  return (
    <TouchableOpacity activeOpacity={1} onPress={handleJump} style={styles.marioGameContainer}>
      <View style={[styles.marioPlayer, { bottom: GAME_HEIGHT - playerY - PLAYER_SIZE }]} />
      {obstacles.map(o => <View key={o.id} style={[styles.marioObstacle, { left: o.x }]} />)}
      <View style={styles.marioGround} />
      <Text style={styles.marioScore}>Score: {score}</Text>
      {gameOver && <Text style={styles.marioGameOver}>Game Over! Tap to restart.</Text>}
    </TouchableOpacity>
  );
};

// --- 4. Draggable Window Component ---
interface DraggableWindowProps {
  id: number;
  title: string;
  children: React.ReactNode;
  onClose: (id: number) => void;
  onFocus: (id: number) => void;
  zIndex: number;
  initialPos: { x: number; y: number };
}

const DraggableWindow: React.FC<DraggableWindowProps> = ({ id, title, children, onClose, onFocus, zIndex, initialPos }) => {
  // Store position in state
  const [position, setPosition] = useState(initialPos);
  
  // Use a ref to store the *current* position for the pan responder
  // This prevents stale state inside the pan responder's callbacks
  const positionRef = useRef(initialPos);
  positionRef.current = position; // Keep the ref updated on every render

  // Keep a ref to the position before dragging started
  const panStart = useRef({ x: 0, y: 0 }).current;

  const panResponder = useMemo(() => PanResponder.create({
    // Ask to be the responder
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt, gestureState) => {
      // Store starting position using the *ref* to get the current value
      panStart.x = positionRef.current.x;
      panStart.y = positionRef.current.y;
      // Bring window to front
      onFocus(id);
    },
    onPanResponderMove: (evt, gestureState) => {
      // Update position based on gesture
      let newX = panStart.x + gestureState.dx;
      let newY = panStart.y + gestureState.dy;

      // Clamp to screen boundaries (using your improved logic)
      const windowWidth = 300; // from styles.window
      const windowHeight = 250; // from styles.window
      newX = Math.max(60, Math.min(newX, screenWidth - windowWidth)); // 60 = new dock width
      newY = Math.max(38, Math.min(newY, screenHeight - windowHeight)); // 28 (bar height) + 10 (top margin)
      
      // Set the state to trigger a re-render
      setPosition({ x: newX, y: newY });
    },
    onPanResponderRelease: () => {
      // Clean up
    },
  }), [id, onFocus, panStart]); // Removed 'position' from dependencies

  return (
    <View style={[styles.window, { top: position.y, left: position.x, zIndex }]}>
      {/* Window Header (Drag Handle) */}
      <View style={styles.windowHeader} {...panResponder.panHandlers}>
        <Text style={styles.windowTitle}>{title}</Text>
        <TouchableOpacity onPress={() => onClose(id)} style={styles.closeButton}>
          <Feather name="x" size={16} color="#ccc" />
        </TouchableOpacity>
      </View>
      {/* Window Body */}
      <View style={styles.windowBody}>
        {children}
      </View>
    </View>
  );
};



// --- 5. Top Bar Component ---
const TopBar = () => {
  const [time, setTime] = useState(new Date());

  React.useEffect(() => {
    // Update time every second
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={styles.topBar}>
      <Text style={styles.topBarText}>{formattedTime}</Text>
      <View style={styles.statusIcons}>
        <Ionicons name="wifi" size={16} color="#fff" />
        <Ionicons name="battery-full" size={16} color="#fff" style={{ marginLeft: 8 }} />
      </View>
    </View>
  );
};

// --- 6. Side Dock Component ---
const Dock = ({ onOpenWindow }: { onOpenWindow: (type: 'terminal' | 'files' | 'game') => void }) => {
  const [ramUsage, setRamUsage] = useState(0); // Changed type to 'any' for now
  const [networkSpeed, setNetworkSpeed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate RAM usage between 30% and 50%
      setRamUsage(30 + Math.random() * 20);
      // Simulate network speed (download) between 0 and 5 MB/s
      setNetworkSpeed(Math.random() * 5);
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.dock}>
      <View>
        <TouchableOpacity style={styles.dockIcon} onPress={() => onOpenWindow('terminal')}>
          <Feather name="terminal" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.dockIcon} onPress={() => onOpenWindow('files')}>
          <MaterialCommunityIcons name="folder" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.dockIcon} onPress={() => Linking.openURL('https://aayush-kewat-portfolio.vercel.app/')}>
          <MaterialCommunityIcons name="firefox" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.dockIcon} onPress={() => onOpenWindow('game')}>
          <Ionicons name="game-controller" size={30} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.statText}>RAM</Text>
        <Text style={styles.statValue}>{ramUsage.toFixed(1)}%</Text>
        <View style={styles.statSeparator} />
        <Text style={styles.statText}>NET</Text>
        <Text style={styles.statValue}>{networkSpeed.toFixed(2)}</Text>
        <Text style={styles.statUnit}>MB/s</Text>
      </View>
    </View>
  );
};

// --- 7. Main Screen Component ---
export default function KaliDesktopScreen() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [maxZ, setMaxZ] = useState(0); // To manage window stacking
  const windowIdCounter = useRef(0);

  // Function to open a new window
  const openWindow = (type: 'terminal' | 'files' | 'game') => {
    const newId = windowIdCounter.current++;
    const newZ = maxZ + 1;
    setMaxZ(newZ);

    let title = 'Window';
    if (type === 'terminal') title = 'root@kali: ~';
    if (type === 'files') title = 'Files';
    if (type === 'game') title = 'Super Mario';

    setWindows([
      ...windows,
      {
        id: newId,
        type: type,
        title: title,
        zIndex: newZ,
        // Stagger new windows
        initialPos: { x: 40 + (windows.length % 5) * 20, y: 60 + (windows.length % 5) * 20 }
      }
    ]);
  };

  // Function to close a window
  const closeWindow = (id: number) => {
    setWindows(windows.filter(w => w.id !== id));
  };

  // Function to bring a window to the front
  const bringToFront = (id: number) => {
    const newZ = maxZ + 1;
    setMaxZ(newZ);
    setWindows(windows.map(w =>
      w.id === id ? { ...w, zIndex: newZ } : w
    ));
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <ImageBackground
        // Using a placeholder background
        source={{ uri: 'https://w0.peakpx.com/wallpaper/876/1004/HD-wallpaper-hack-android-kalilinux.jpg' }}
        style={styles.desktop}
        resizeMode="cover"
      >
        {/* We use SafeAreaView just for the top bar to avoid the notch */}
        <SafeAreaView style={{ zIndex: 100 }}>
           <TopBar />
        </SafeAreaView>

        <Dock onOpenWindow={openWindow} />

        {/* Desktop Icons */}
        <View style={styles.desktopIcons}>
          <TouchableOpacity style={styles.desktopIcon} onPress={() => Alert.alert('Access Denied', 'You do not have permission to open rockyou.txt.gz.')}>
            <MaterialCommunityIcons name="file" size={40} color="white" />
            <Text style={styles.iconLabel}>rockyou.txt.gz</Text>
          </TouchableOpacity>
        </View>

        {/* Render all open windows */}
        {windows.map(win => (
          <DraggableWindow
            key={win.id}
            id={win.id}
            title={win.title}
            onClose={closeWindow}
            onFocus={bringToFront}
            zIndex={win.zIndex}
            initialPos={win.initialPos}
          >
            {/* Render content based on window type */}
            {win.type === 'terminal' && <Terminal />}
            {win.type === 'game' && <MarioGame />}
            {win.type === 'files' && <FilesApp />}
          </DraggableWindow>
        ))}

      </ImageBackground>
    </View>
  );
}