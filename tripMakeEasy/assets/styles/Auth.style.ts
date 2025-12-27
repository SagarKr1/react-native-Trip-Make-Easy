import { StyleSheet } from "react-native";
import { ColorScheme } from "@/hooks/Theme";

export const createAuthStyle = (colors: ColorScheme) => {
    return StyleSheet.create({
        main: {
            flex: 1,
            backgroundColor: colors.surface
        },
        container: {
            position: "relative",
        },
        image: {
            width: "100%",
            height: "100%",
            resizeMode: "cover",
            borderBottomLeftRadius: 24,
            borderBottomRightRadius: 24,
        },
        overlay: {
            position: "absolute",
            bottom: 40,
            left: 20,
            right: 20,
        },
        title: {
            color: "#ffffff",
            fontSize: 28,
            fontWeight: "700",
            lineHeight: 34,
            textShadowColor: "rgba(0,0,0,0.6)",
            textShadowOffset: { width: 0, height: 2 },
            textShadowRadius: 6,
        },
        homeBody: {
            flex:1,
            paddingTop: 20,
            paddingHorizontal: 10
        },
        homeContain:{
            // flex:1
        },
        homeORContainer: {
            flexDirection: "row",
            alignItems: "center",
            marginVertical: 20,
        },
        line: {
            flex: 1,
            height: 1,
        },
        text: {
            marginHorizontal: 12,
            fontSize: 14,
            fontWeight: "500",
        },
    })
}