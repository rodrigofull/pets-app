import React, { useState } from 'react';
value={status}
onChangeText={setStatus}
style={{
borderWidth: 1,
marginBottom: 10,
padding: 8,
borderRadius: 6,
}}
/>


<Text>Descrição:</Text>
<TextInput
value={description}
onChangeText={setDescription}
style={{
borderWidth: 1,
marginBottom: 10,
padding: 8,
borderRadius: 6,
height: 90,
}}
multiline
/>


<Button onPress={pickImage}>Selecionar Foto</Button>


{image && (
<Image
source={{ uri: image.uri }}
style={{
width: 200,
height: 200,
marginTop: 15,
borderRadius: 10,
alignSelf: "center",
}}
/>
)}


<Button onPress={getLocation} style={{ marginTop: 15 }}>
Usar Localização Atual
</Button>


{location.lat && (
<Text style={{ marginTop: 10 }}>
Lat: {location.lat} | Lng: {location.lng}
</Text>
)}


<Button onPress={handleSubmit} style={{ marginTop: 20 }}>
{loading ? "Enviando..." : "Postar Pet"}
</Button>
</View>
);
}''