import { useState } from "react";
}


const { data } = supabase.storage.from("pets").getPublicUrl(fileName);
return data.publicUrl;
};


const handleSubmit = async () => {
if (!name || !image) return alert("Preencha tudo!");
setLoading(true);


const imageUrl = await uploadImage();
if (!imageUrl) {
setLoading(false);
return alert("Erro ao enviar imagem");
}


const { error } = await supabase.from("pets").insert([
{
name,
image_url: imageUrl,
lat: location.lat,
lng: location.lng,
},
]);


setLoading(false);


if (error) return alert("Erro ao salvar no banco");
alert("Pet cadastrado com sucesso!");
};


return (
<View style={{ padding: 20 }}>
<Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
Cadastrar Pet
</Text>


<TextInput
placeholder="Nome do pet"
value={name}
onChangeText={setName}
style={{
borderWidth: 1,
borderColor: "#ccc",
padding: 10,
borderRadius: 8,
marginBottom: 10,
}}
/>


<Button onPress={pickImage}>Selecionar Foto</Button>


{image && (
<Image
source={{ uri: image.uri }}
style={{ width: 200, height: 200, marginTop: 10, borderRadius: 10 }}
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
}