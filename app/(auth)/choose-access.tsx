import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from "react-native-svg";
import { ArrowRight, Lock, Search, UserPlus } from "lucide-react-native";

// ─────────────────────────────────────────────────────────────
// 👉 IMAGEN CENTRAL: cuando tengas la imagen, ponla en /assets y
//    descomenta la línea de abajo (borra el `null`). El resto
//    (arriba y botones) ya está armado.
//    const HERO_IMAGE = require("@/assets/inicio-hero.png");
const HERO_IMAGE = require("@/assets/fotodelinicio.png");
const LOGO_IMAGE = require("@/assets/monteizasinfondo.png");
// ─────────────────────────────────────────────────────────────

export default function ChooseAccess() {
  return (
    <View className="flex-1 bg-[#121049]">
      <SafeAreaView edges={["top", "bottom"]} className="flex-1 px-6 pb-6">

        <View className="items-center mt-20">

          <View className="flex-row items-center justify-center gap-2 mb-8">

              <Image
              source={LOGO_IMAGE}
              resizeMode="contain"
              className="w-10 h-10"
            />

               <Text className="text-white text-2xl font-extrabold">
              Monetiza<Text className="text-[#B78BF7]">Lab</Text>
            </Text>

          </View>


          <Text className="text-white text-4xl font-extrabold text-center mt-8">
            Bienvenido a
          </Text>
          <Svg height={64} width={320}>
            <Defs>
              <SvgLinearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#EC4899" />
                <Stop offset="0.5" stopColor="#A855F7" />
                <Stop offset="1" stopColor="#6366F1" />
              </SvgLinearGradient>
            </Defs>
            <SvgText
              fill="url(#brandGrad)"
              fontSize={48}
              fontWeight="bold"
              x={160}
              y={48}
              textAnchor="middle"
            >
              MonetizaLab
            </SvgText>
          </Svg>


          <Text className="text-white/70 text-lg text-center mt-4 leading-6">
            Conecta con creadores o{"\n"}monetiza tu comunidad
          </Text>
        </View>


        <View className="flex-1 my-6 items-center justify-center">
          {HERO_IMAGE ? (
            <Image
              source={HERO_IMAGE}
              resizeMode="contain"
              className="w-full h-full"
            />
          ) : (
            <View className="w-full h-full rounded-3xl border border-dashed border-white/15 items-center justify-center">
              <Text className="text-white/30 text-base">Aquí va tu imagen</Text>
            </View>
          )}
        </View>

        {/* ───────── Botones abajo ───────── */}
        <View>
          {/* Explorar creadores */}
          <Pressable
            onPress={() => router.push("/(auth)/login-client")}
            style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
          >
            <View className="rounded-full overflow-hidden">
              <LinearGradient
                colors={["#EC4899", "#A855F7", "#6366F1"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <View className="flex-row items-center px-6 py-4">
                  <Search size={22} color="#fff" />
                  <Text className="flex-1 text-center text-white font-bold text-lg">
                    Explorar creadores
                  </Text>
                  <ArrowRight size={22} color="#fff" />
                </View>
              </LinearGradient>
            </View>
          </Pressable>

          {/* Soy creador */}
          <Pressable
            onPress={() => router.push("/(auth)/login-hostess")}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="mt-3 rounded-full border border-white/15 bg-white/5"
          >
            <View className="flex-row items-center px-6 py-4">
              <UserPlus size={22} color="#fff" />
              <Text className="flex-1 text-center text-white font-bold text-lg">
                Soy creador
              </Text>
              <ArrowRight size={22} color="#fff" />
            </View>
          </Pressable>

          {/* Acceso administrador */}
          <Pressable
            onPress={() => router.push("/(auth)/login-admin")}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
            className="flex-row items-center justify-center gap-2 mt-5"
          >
            <Lock size={15} color="#9CA3AF" />
            <Text className="text-white/50 text-base underline">
              Acceso administrador
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
