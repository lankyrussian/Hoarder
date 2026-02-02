import React, { useState } from "react";
import { Button, Platform, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function BrowserScreen() {

  if (Platform.OS === "web") {
    return (
      <div style={{ flex: 1, height: "100vh", display: "flex", flexDirection: "column" }}>
        <input
          style={{ padding: 8, border: "1px solid #ccc", margin: 8, borderRadius: 5 }}
          placeholder="Web fallback"
        />
        <iframe src="https://google.com" style={{ flex: 1, border: "none" }} />
      </div>
    );
  }


  const [url, setUrl] = useState("https://google.com");
  const [input, setInput] = useState(url);

  const normalizeUrl = (url: string) => {
    if (!url) return "";
  let formattedUrl = url.trim();

  // If it doesn't start with http/https, prepend https://
  if (!/^https?:\/\//i.test(formattedUrl)) {
    formattedUrl = `https://${formattedUrl}`;
  }

  return formattedUrl;
};

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Simple address bar */}
      <View style={{ flexDirection: "row", padding: 8 }}>
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 8,
            borderRadius: 5,
          }}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() => setUrl(normalizeUrl(input))}
          placeholder="Enter a URL"
        />
        <Button title="Go" onPress={() => setUrl(normalizeUrl(input))} />
      </View>

      {/* Web browser */}
      <WebView source={{ uri: url }} style={{ flex: 1 }} />
    </SafeAreaView>

    
  );
}
