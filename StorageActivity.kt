import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import com.google.firebase.ktx.Firebase
import com.google.firebase.storage.ktx.storage

class StorageActivity : Activity() {

    private val storage = Firebase.storage
    private val storageRef = storage.reference

    private val PICK_IMAGE_REQUEST = 123 // Choose an appropriate request code

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        //setContentView(R.layout.activity_storage) // Replace with your layout if needed

        // Choose image from gallery
        val intent = Intent()
        intent.type = "image/*"
        intent.action = Intent.ACTION_GET_CONTENT
        startActivityForResult(Intent.createChooser(intent, "Select Picture"), PICK_IMAGE_REQUEST)
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == PICK_IMAGE_REQUEST && resultCode == RESULT_OK && data != null && data.data != null) {
            val filePath: Uri = data.data!!
            uploadImage(filePath)
        }
    }

    private fun uploadImage(filePath: Uri) {
        // *** REPLACE "images/your_image.jpg" with your desired storage path ***
        val imageRef = storageRef.child("images/your_image.jpg") // Customize path

        imageRef.putFile(filePath)
            .addOnSuccessListener {
                Toast.makeText(this, "Upload Successful", Toast.LENGTH_SHORT).show()
                // You can get the download URL here if needed
                imageRef.downloadUrl.addOnSuccessListener { uri ->
                    // Handle the download URL
                    println("Image download URL: $uri")
                }
            }
            .addOnFailureListener {
                Toast.makeText(this, "Upload Failed", Toast.LENGTH_SHORT).show()
            }
    }
}