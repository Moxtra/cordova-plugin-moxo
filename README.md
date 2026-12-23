Moxo is an AI workflow automation platform for business operations.

# 🚀 Moxo Cordova Plugin (`@moxtradeveloper/cordova-plugin-moxo`)

[![Apache Cordova](https://img.shields.io/badge/Apache%20Cordova-%3E%3D13.0.0-E8E8E8.svg?style=flat-square&logo=apachecordova)](https://cordova.apache.org)
[![Android](https://img.shields.io/badge/cordova--android-%3E%3D15.1.0%20%7C%20SDK%2010.14.1-3DDC84.svg?style=flat-square&logo=android)](https://developer.android.com)
[![iOS](https://img.shields.io/badge/cordova--ios-%3E%3D8.0.0%20%7C%20MEPSDK%2010.14.1-000000.svg?style=flat-square&logo=apple)](https://developer.apple.com/ios)
[![NPM](https://img.shields.io/badge/npm-%40moxtradeveloper%2Fcordova--plugin--moxo-CB3837.svg?style=flat-square&logo=npm)](https://www.npmjs.com/package/@moxtradeveloper/cordova-plugin-moxo)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Welcome to the **Moxo Cordova Plugin Repository (`@moxtradeveloper/cordova-plugin-moxo`)**! This package provides the official Apache Cordova wrapper for the Moxo Mobile SDK, enabling cross-platform mobile hybrid applications to embed client collaboration portals, real-time messaging, document collaboration, service request management, and WebRTC video meetings.

---

## 📖 1. What is this Project?

### The Core Concept
The **Moxo Cordova Plugin** bridges native iOS (`MEPSDK.framework` via CocoaPods `MEPSDKDylib`) and Android (`com.moxtra:mep-sdk` AAR) client libraries into Apache Cordova applications. 

It exposes the unified `window.Moxtra` JavaScript interface, allowing hybrid mobile apps to configure domains, authenticate users via OAuth access tokens, present interactive collaboration portals, handle push notifications, and conduct real-time audio/video meetings.

### Key Capabilities
* **Full Collaboration Surface:** Embed or launch chat conversations, shared document binders, timeline feeds, service request workflows, and live chat.
* **Flexible Presentation Modes:** Present full-screen modal portals (`showMEPWindow`), conversations-only lite windows (`showMEPWindowLite`), or embed views directly into specific HTML DOM elements (`showMEPWindowInDiv`, `showServiceRequestInDiv`, `showLiveChatInDiv`, `showClientDashboardInDiv`).
* **Interactive Meetings & Calling:** Start instant meetings, schedule future meetings, and join meetings anonymously or as an authenticated user, complete with audio/video controls.
* **Push Notification Gateway:** Seamlessly relays APNs and FCM device tokens to Moxo servers, verifies incoming notifications, and extracts routing payloads (`chat_id`, `feed_sequence`, `session_id`).
* **Bi-Directional Native Events:** Subscribe to lifecycle callbacks including user logout, meeting actions, call triggers, close events, and real-time unread badge updates.

---

## 📂 2. Repository Anatomy

```
cordova-plugin-moxo/
├── plugin.xml                  # Cordova plugin manifest & platform bindings
├── package.json                # NPM package definition (@moxtradeveloper/cordova-plugin-moxo)
├── www/                        # JavaScript interface exported to apps
│   ├── moxtra.js               # Primary 'window.Moxtra' API module
│   └── helper.js               # DOM style & transparency management for embedded div views
├── src/                        # Native platform bridges
│   ├── android/                # Android Java bridge (MoxtraPlugin) & Gradle build files
│   │   ├── com/moxtra/mepplugin/ # Plugin implementation & fragment managers
│   │   ├── ids.xml             # Custom Android resource identifiers
│   │   ├── moxtrabuild1.gradle # Maven repository definitions
│   │   └── moxtrabuild2.gradle # SDK dependency bindings & resource packaging rules
│   └── ios/                    # iOS Objective-C / Swift bridge (MoxtraIntegration)
│       ├── MoxtraIntegration.* # CDVPlugin implementation
│       ├── MoxtraOverlayWindow.* # Window overlay management for hybrid views
│       ├── MXDelegateMapper.*  # Native delegate callback router
│       ├── MoxtraAspects.*     # Method swizzling & interception utilities
│       ├── Void.swift          # Swift bridging anchor
│       └── Moxo-Bridging-Header.h # Bridging header
├── scripts/                    # Platform hooks
│   ├── android/                # Android lifecycle scripts
│   └── ios/                    # iOS install scripts (CocoaPods repository update)
├── tests/                      # Cordova plugin test framework suite (Jasmine)
└── docs/                       # JSDoc generated API documentation
```

| Module / Directory Path | Role in the Ecosystem | Description |
| :--- | :--- | :--- |
| 📄 [plugin.xml](./plugin.xml) | **Cordova Manifest** | Declares plugin identifiers, Cordova engine constraints, iOS frameworks/pods, and Android activities. |
| 📁 [www](./www) | **JavaScript Bridge** | Exports the global `window.Moxtra` JavaScript interface and DOM styling utilities. |
| 📁 [src/android](./src/android) | **Android Native Bridge** | `MoxtraPlugin.java` handling Cordova `exec` actions, layouts, and Gradle configurations linking `com.moxtra:mep-sdk:10.14.1`. |
| 📁 [src/ios](./src/ios) | **iOS Native Bridge** | `MoxtraIntegration.m` handling Cordova commands, overlay windows, and linking `MEPSDKDylib` (10.14.1). |
| 📁 [scripts](./scripts) | **Build & Install Hooks** | Lifecycle hooks executed during `plugin install` / `plugin uninstall`. |
| 📁 [tests](./tests) | **Test Suite** | Jasmine test suite validating plugin loading, domain setup, authentication, and chat APIs. |
| 📁 [docs](./docs) | **API Reference** | Generated HTML API documentation for all JavaScript methods. |

---

## ⚙️ 3. Prerequisites & Environment Setup

Ensure your local development environment meets the following requirements:

* **Node.js:** Node.js **v20+** or **v22+** (LTS recommended).
* **Cordova CLI:** Version **13.0.0+** (`npm install -g cordova`).
* **Android Environment:**
  * `cordova-android` **>= 15.1.0** (15.0.0 does not build with Gradle 9).
  * Android Gradle Plugin **9.1.0+** with Gradle **9.3.1+**. These are newer than the `cordova-android` defaults, so set them in `config.xml` (see [Android Configuration](#android-configuration)).
  * Android Studio with Android SDK Platform 37 (compileSdk 37, minSdk 24).
  * Java Development Kit (JDK) 17.
* **iOS Environment:**
  * `cordova-ios` **>= 8.0.0**.
  * iOS 15.0+ deployment target.
  * Xcode 15+ / 16+.
  * Swift 5.0.
  * CocoaPods 1.16.2+.

---

## 🛠️ 4. Quick Start: Installation & Setup

### 1️⃣ Installation

Install the plugin into your Cordova project from npm:

```bash
cordova plugin add @moxtradeveloper/cordova-plugin-moxo
```

Or install directly from the GitHub repository:

```bash
cordova plugin add https://github.com/Moxtra/cordova-plugin-moxo.git
```

### 2️⃣ Platform Configuration

#### Android Configuration
The plugin registers all necessary Android activities and permissions in `plugin.xml`. 
* **Build Settings (required):** The Moxo SDK needs newer build settings than the `cordova-android` defaults. Add these to your app's `config.xml`:
  ```xml
  <platform name="android">
      <preference name="android-compileSdkVersion" value="37" />
      <preference name="AndroidGradlePluginVersion" value="9.1.1" />
      <preference name="GradleVersion" value="9.3.1" />
      <preference name="AndroidJavaSourceCompatibility" value="17" />
      <preference name="AndroidJavaTargetCompatibility" value="17" />
  </platform>
  ```
* **Task Affinity:** You can customize task affinity by specifying the preference in your app's `config.xml`:
  ```xml
  <preference name="TASK_AFFINITY" value=".mep" />
  ```
* **Div Embedding Support:** If your application only opens full-screen MEP windows and does not embed Moxo views inside HTML `<div>` containers (`showMEPWindowInDiv`, etc.), you can disable div interception:
  ```xml
  <preference name="SupportMoxoDivAPI" value="false" />
  ```

#### iOS Configuration
* **Deployment Target (required):** The Moxo SDK needs iOS 15.0, but `cordova-ios` defaults to 13.0. Add this to your app's `config.xml` before adding the plugin:
  ```xml
  <platform name="ios">
      <preference name="deployment-target" value="15.0" />
  </platform>
  ```

The plugin pulls `MEPSDKDylib` via CocoaPods and configures necessary `Info.plist` usage descriptions (Camera, Microphone, Photo Library, Calendar, Contacts, Bluetooth, and VoIP background modes). When preparing iOS:
```bash
cordova platform add ios
cd platforms/ios && pod install && cd ../..
```

---

## 💻 5. Usage & JavaScript API Guide

All functionality is accessible on the global `window.Moxtra` object (also exported as a module).

### 1️⃣ Setup Domain & Authenticate

Before invoking any collaboration APIs, set the Moxo base domain and authenticate using a user access token:

```javascript
document.addEventListener('deviceready', function() {
    // 1. Configure the Moxo server domain
    window.Moxtra.setupDomain('your-subdomain.moxo.com');

    // 2. Fetch user access token via Moxo OAuth REST API
    var tokenEndpoint = 'https://your-subdomain.moxo.com/v1/core/oauth/token';
    fetch(tokenEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            client_id: 'YOUR_CLIENT_ID',
            client_secret: 'YOUR_CLIENT_SECRET',
            org_id: 'YOUR_ORG_ID',
            unique_id: 'USER_UNIQUE_ID'
        })
    })
    .then(response => response.json())
    .then(data => {
        var accessToken = data.access_token;

        // 3. Link account with access token
        window.Moxtra.linkWithAccessToken(accessToken, function(success) {
            console.log('Moxo user authenticated successfully');
        }, function(error) {
            console.error('Authentication failed:', error.error_code, error.error_message);
        });
    })
    .catch(err => console.error('Token fetch error:', err));
}, false);
```

### 2️⃣ Presenting Collaboration Windows

#### Full MEP Portal
Opens the primary Moxo engagement window covering Conversations, Contacts, Calendar, and Settings:
```javascript
window.Moxtra.showMEPWindow();
```

#### Lite Window (Conversations Only)
Displays only the active conversations view:
```javascript
window.Moxtra.showMEPWindowLite();
```

#### Hide & Destroy Window
```javascript
// Hide the visible MEP window
window.Moxtra.hideMEPWindow();

// Destroy the window instance and release DOM resources
window.Moxtra.destroyMEPWindow();
```

---

### 3️⃣ Embedding Views in HTML Elements (`<div>`)

Moxo views can be rendered inside a transparent HTML `<div>` inside your hybrid app layout:

```javascript
var container = document.getElementById('moxo-container');

// Embed the primary MEP portal
window.Moxtra.showMEPWindowInDiv(container);

// Embed the Client Dashboard (for client users)
window.Moxtra.showClientDashboardInDiv(container);

// Embed the Service Requests view
window.Moxtra.showServiceRequestInDiv(container);

// Embed the Live Chat channel list
window.Moxtra.showLiveChatInDiv(container);
```

#### Managing Interactivity for Overlapping Elements
If your app overlays native HTML buttons or menus on top of an embedded Moxo view, manage touch hit-testing using:
```javascript
// Enable touches on overlapping HTML element
window.Moxtra.makeDivInteractive(buttonElement);

// Restore default touch passing when element is hidden or unmounted
window.Moxtra.makeDivNoninteractive(buttonElement);
```

---

### 4️⃣ Conversations, Workspaces & Service Requests

#### Open Specific Chat
Open an existing conversation by ID and optionally scroll to a specific feed:
```javascript
var chatId = "CBPErkesrtOeFfURA6gusJAD";
var feedSequence = 191; // Optional, pass null to open at latest feed

window.Moxtra.openChat(chatId, feedSequence, function(success) {
    console.log('Chat opened successfully');
}, function(error) {
    console.error('Failed to open chat:', error.error_message);
});
```

#### Open Live Chat
```javascript
// Open live chat channel with optional prefilled message
var options = {
    channel_id: "CHANNEL_ID",
    message: "Hello, I need assistance with my account."
};

window.Moxtra.openLiveChat(options, function(success) {
    console.log('Live chat opened');
}, function(error) {
    console.error('Failed to open live chat:', error.error_message);
});
```

#### Open Service Requests & Workspaces
```javascript
// Open client service requests
window.Moxtra.openServiceRequest(function(success) {
    console.log('Service request opened');
}, function(error) {
    console.error('Failed to open service request:', error.error_message);
});

// Open inbox workspace
window.Moxtra.openInboxWorkspace(function(success) {
    console.log('Inbox workspace opened');
}, function(error) {
    console.error('Failed to open inbox workspace:', error.error_message);
});
```

---

### 5️⃣ Real-Time Meetings & Video Calls

#### Start an Instant Meeting
```javascript
var topic = "Quarterly Business Review";
var invitees = ["user_unique_id_1", "user_unique_id_2"];
var chatId = null; // Optional chat context
var options = {
    auto_join_audio: true,
    auto_start_video: true
};

window.Moxtra.startMeet(topic, invitees, chatId, options, function(result) {
    console.log('Meeting started, session ID:', result.session_id);
}, function(error) {
    console.error('Failed to start meeting:', error.error_message);
});
```

#### Schedule a Meeting
```javascript
var topic = "Client Planning Session";
var invitees = ["client_unique_id"];
var chatId = null;
var options = {
    start_time: String(Date.now() + 3600000),  // 1 hour from now (timestamp in ms)
    end_time: String(Date.now() + 7200000)     // 2 hours from now
};

window.Moxtra.scheduleMeet(topic, invitees, chatId, options, function(result) {
    console.log('Meeting scheduled, session ID:', result.session_id);
}, function(error) {
    console.error('Failed to schedule meeting:', error.error_message);
});
```

#### Join an Existing Meeting
```javascript
var sessionId = "255576178";

// Join as authenticated user
window.Moxtra.joinMeet(sessionId, function(success) {
    console.log('Joined meeting');
}, function(error) {
    console.error('Failed to join meeting:', error.error_message);
});

// Join anonymously
var guestOptions = {
    display_name: "Sarah Connor",
    email: "sarah.connor@example.com"
};
window.Moxtra.joinMeetAnonymously(sessionId, guestOptions, function(success) {
    console.log('Joined meeting anonymously');
}, function(error) {
    console.error('Failed to join meeting anonymously:', error.error_message);
});
```

---

### 6️⃣ Push Notifications

#### 1. Register Device Token
Relay the APNs device token (iOS) or FCM registration token (Android) to Moxo:
```javascript
// Using your notification plugin (e.g. cordova-plugin-firebase-messaging)
window.cordova.plugins.firebase.messaging.getToken().then(function(token) {
    console.log('Relaying push token to Moxo:', token);
    window.Moxtra.registerNotification(token);
});
```

#### 2. Handle Incoming Notifications
Check whether an incoming push payload belongs to Moxo and extract routing parameters:
```javascript
function handlePushPayload(payload) {
    // Check if notification belongs to Moxo
    window.Moxtra.isMEPNotification(JSON.stringify(payload), function(isMoxo) {
        if (!isMoxo) return;

        // Parse notification details
        window.Moxtra.parseRemoteNotification(JSON.stringify(payload), function(info) {
            console.log('Moxo Notification Info:', info);
            
            // Route to target chat
            if (info.chat_id) {
                window.Moxtra.openChat(info.chat_id, info.feed_sequence, function() {}, function(err) {});
            }
            // Or join meet
            else if (info.session_id) {
                window.Moxtra.joinMeet(info.session_id, function() {}, function(err) {});
            }
        }, function(error) {
            console.error('Failed to parse remote notification:', error.error_message);
        });
    });
}
```

---

### 7️⃣ Event Handlers & Session State

#### Unread Badge Count
```javascript
// Query unread message count
window.Moxtra.getUnreadMessageCount(function(count) {
    console.log('Total unread messages:', count);
}, function(error) {});

// Filter unread count by type (5: Live Chat, 6: Service Request, 8: Inbox Workspace)
window.Moxtra.getUnreadMessageCountWithOption({ type: 5 }, function(count) {
    console.log('Live chat unread messages:', count);
}, function(error) {});

// Subscribe to real-time count updates
window.Moxtra.onUnreadMessageCountUpdated(function(count) {
    console.log('Unread badge updated:', count);
});
```

#### Session Lifecycle & Navigation Hooks
```javascript
// Check linked status
window.Moxtra.isLinked(function(linked) {
    console.log('Is user currently linked:', linked);
});

// Logout user
window.Moxtra.unlink();

// User logged out event (manual logout or session timeout)
window.Moxtra.onLogout(function() {
    console.log('User has been logged out');
});

// Close button clicked on top-left of MEP window
window.Moxtra.onCloseButtonClicked(function() {
    console.log('Close button tapped; hiding window');
    window.Moxtra.hideMEPWindow();
});

// Get user last active timestamp in ms (for inactivity watchdogs)
window.Moxtra.getLastActiveTimestamp(function(timestamp) {
    console.log('Last active timestamp:', timestamp);
}, function(error) {});
```

#### Action Interceptors
```javascript
// Intercept call button clicked in chat
window.Moxtra.onCallButtonClicked(function(data) {
    console.log('Call button tapped in chat:', data.chat_id, data.unique_ids);
});

// Intercept join meet button clicked
window.Moxtra.onJoinMeetButtonClicked(function(data) {
    console.log('Join meet clicked for session:', data.session_id);
});

// Intercept add member button clicked
window.Moxtra.onAddMemberInChatClicked(function(data) {
    console.log('Add member clicked in chat:', data.chat_id);
});

// Dynamically permit or hide the add member button in chat
window.Moxtra.canAddUserInChat(function(data) {
    console.log('Evaluating add user permission for chat:', data.chat_id);
    return true; // Return boolean
});
```

#### Feature Flags
```javascript
// Toggle features dynamically
window.Moxtra.setFeatureConfig({
    voice_message_enabled: true
});
```

---

## 🧪 6. Testing

The repository includes an automated Jasmine test suite under [`tests/`](./tests).

To run the plugin tests using the Cordova Test Framework (`cordova-plugin-test-framework`):
1. Create a test Cordova project.
2. Add the test framework and this plugin:
   ```bash
   cordova plugin add cordova-plugin-test-framework
   cordova plugin add /path/to/cordova-plugin-moxo
   ```
3. Update `config.xml` to set the entry point to `cdvtests/index.html`.
4. Deploy to your connected Android or iOS device or emulator.

---

## 📦 7. Building & Publishing

To package and publish updates to npm:

```bash
# Package the plugin archive
npm pack

# Publish package under the @moxtradeveloper scope
npm publish --access public
```

---

## 🌿 8. Versioning & Git Strategy

* **Main Branch:** `main` — Canonical source of truth for the Cordova Moxo plugin.
* **Release Versions:** Aligns with Moxo SDK releases (`10.14.1`).
* **Repository URL:** `https://github.com/Moxtra/cordova-plugin-moxo.git`
