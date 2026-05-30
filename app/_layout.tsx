import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen 
        name="details" 
        options={{
         title: "Details",
         headerBackButtonDisplayMode: "minimal",
         presentation: "formSheet",
        //  sheetAllowedDetents: [0.8] //static
         sheetAllowedDetents: [0.5, 0.8], //dynamic heights
         sheetCornerRadius: 30,
         sheetGrabberVisible: true, //to see the top marker for scrolling
        //  headerShown: false //to hide the header like home etc.
         }} />
    </Stack>
  );
}
