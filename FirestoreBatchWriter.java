package com.example;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.firestore.Firestore;
import com.google.cloud.firestore.FirestoreOptions;
import com.google.cloud.firestore.WriteBatch;

import java.io.FileInputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

public class FirestoreBatchWriter {

    public static void main(String[] args) throws IOException {

        // *** REPLACE WITH YOUR PROJECT ID ***
        String projectId = "your-project-id";

        // Path to your service account key file
        String serviceAccountKeyPath = "serviceAccountKey.json";

        FirestoreOptions firestoreOptions = FirestoreOptions.getDefaultInstance().toBuilder()
                .setProjectId(projectId)
                .setCredentials(
                        GoogleCredentials.fromStream(new FileInputStream(serviceAccountKeyPath)))
                .build();

        Firestore db = firestoreOptions.getService();

        WriteBatch batch = db.batch();

        // Example data
        Map<String, Object> data1 = new HashMap<>();
        data1.put("name", "Alice");
        data1.put("age", 30);

        Map<String, Object> data2 = new HashMap<>();
        data2.put("name", "Bob");
        data2.put("age", 40);

        // *** REPLACE "your_collection" and document IDs with your actual collection and document IDs ***
        batch.set(db.collection("your_collection").document("doc1"), data1);
        batch.set(db.collection("your_collection").document("doc2"), data2);

        // Commit the batch
        batch.commit().get(); // Use .get() to wait for completion

        System.out.println("Batch write completed successfully.");
    }
}