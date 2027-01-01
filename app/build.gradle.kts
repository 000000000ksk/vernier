plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "io.github.ksk.vernier"
    compileSdk = 34

    defaultConfig {
        applicationId = "io.github.ksk.vernier"
        minSdk = 26
        targetSdk = 34
        versionCode = 24
        versionName = "1.7.1"
    }

    val ksFile = System.getenv("VERNIER_KEYSTORE_PATH")
    val ksPass = System.getenv("VERNIER_KEYSTORE_PASSWORD")
    val keyAliasEnv = System.getenv("VERNIER_KEY_ALIAS")
    val keyPass = System.getenv("VERNIER_KEY_PASSWORD")
    val hasReleaseSigning = !ksFile.isNullOrBlank() &&
        !ksPass.isNullOrBlank() &&
        !keyAliasEnv.isNullOrBlank() &&
        !keyPass.isNullOrBlank() &&
        file(ksFile).exists()

    signingConfigs {
        if (hasReleaseSigning) {
            create("release") {
                storeFile = file(ksFile!!)
                storePassword = ksPass
                keyAlias = keyAliasEnv
                keyPassword = keyPass
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            if (hasReleaseSigning) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
        debug {
            applicationIdSuffix = ".debug"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
}
