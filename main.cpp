#include <WiFi.h>
#include <PubSubClient.h>
#include <ArduinoJson.h>

// ============================
// WiFi Configuration
// ============================
const char* WIFI_SSID = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";

// ============================
// MQTT Configuration
// ============================
const char* MQTT_BROKER = "192.168.1.100";
const int MQTT_PORT = 1883;

const char* MQTT_USERNAME = "mqtt_user";
const char* MQTT_PASSWORD = "mqtt_password";

const char* MQTT_TOPIC = "esp32/sensor/data";

// Unique client ID
const char* MQTT_CLIENT_ID = "ESP32-01";

WiFiClient wifiClient;
PubSubClient mqttClient(wifiClient);

unsigned long lastPublish = 0;

const unsigned long publishInterval = 5000;


// ============================
// Connect WiFi
// ============================
void connectWiFi() {

  Serial.print("Connecting to WiFi");

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println();
  Serial.println("WiFi connected");

  Serial.print("ESP32 IP Address: ");
  Serial.println(WiFi.localIP());
}


// ============================
// Connect MQTT
// ============================
void connectMQTT() {

  while (!mqttClient.connected()) {

    Serial.print("Connecting to MQTT broker...");

    if (mqttClient.connect(
          MQTT_CLIENT_ID,
          MQTT_USERNAME,
          MQTT_PASSWORD
        )) {

      Serial.println("connected");

    } else {

      Serial.print("failed, rc=");
      Serial.println(mqttClient.state());

      delay(2000);
    }
  }
}


// ============================
// Publish Data
// ============================
void publishSensorData() {

  // Example sensor values
  float temperature = random(200, 350) / 10.0;
  float humidity = random(400, 900) / 10.0;

  // JSON document
  StaticJsonDocument<256> jsonDoc;

  jsonDoc["device_id"] = "ESP32-01";
  jsonDoc["temperature"] = temperature;
  jsonDoc["humidity"] = humidity;
  jsonDoc["uptime"] = millis();

  char jsonBuffer[256];

  serializeJson(jsonDoc, jsonBuffer);

  Serial.print("Publishing: ");
  Serial.println(jsonBuffer);

  bool success = mqttClient.publish(
    MQTT_TOPIC,
    jsonBuffer
  );

  if (success) {
    Serial.println("Publish success");
  } else {
    Serial.println("Publish failed");
  }
}


// ============================
// Setup
// ============================
void setup() {

  Serial.begin(115200);

  delay(1000);

  connectWiFi();

  mqttClient.setServer(
    MQTT_BROKER,
    MQTT_PORT
  );
}


// ============================
// Loop
// ============================
void loop() {

  // Reconnect WiFi if disconnected
  if (WiFi.status() != WL_CONNECTED) {
    connectWiFi();
  }

  // Reconnect MQTT if disconnected
  if (!mqttClient.connected()) {
    connectMQTT();
  }

  mqttClient.loop();

  // Publish every 5 seconds
  if (millis() - lastPublish >= publishInterval) {

    lastPublish = millis();

    publishSensorData();
  }
}
