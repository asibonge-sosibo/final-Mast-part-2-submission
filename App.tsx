/**
 * CHRISTOFFEL'S MENU MANAGEMENT APP
 * MAST5112 - Part 2 POE Assignment
 * 
 * This React Native app allows Chef Christoffel to manage his menu items.
 * Features:
 * - Add new dishes with name, description, course, and price
 * - View all menu items in a scrollable list
 * - See total count of dishes
 * - Clean, professional UI with chef-appropriate styling
 */

import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Picker } from '@react-native-picker/picker';

/**
 * TypeScript Interface: MenuItem
 * Defines the structure of each menu item in the app
 * @property id - Unique identifier for each dish (auto-generated)
 * @property dishName - Name of the dish
 * @property description - Brief description of the dish
 * @property course - Type of course (Starters, Mains, or Desserts)
 * @property price - Price of the dish in Rands
 */
interface MenuItem {
  id: string;
  dishName: string;
  description: string;
  course: 'Starters' | 'Mains' | 'Desserts';
  price: string;
}

/**
 * Main App Component
 * Manages the state and rendering of Christoffel's menu management system
 */
export default function App() {
  // STATE MANAGEMENT SECTION
  
  // Array to store all menu items - starts empty (no hardcoded data)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  
  // Form input states - tracks what user types in each field
  const [dishName, setDishName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [course, setCourse] = useState<'Starters' | 'Mains' | 'Desserts'>('Starters');
  const [price, setPrice] = useState<string>('');

  /**
   * FUNCTION: handleAddDish
   * Validates form inputs and adds a new dish to the menu
   * This function is called when the "Add Dish" button is pressed
   */
  const handleAddDish = () => {
    // Validation: Check if all required fields are filled
    if (!dishName.trim()) {
      Alert.alert('Missing Information', 'Please enter a dish name');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Missing Information', 'Please enter a description');
      return;
    }
    if (!price.trim()) {
      Alert.alert('Missing Information', 'Please enter a price');
      return;
    }

    // Validation: Check if price is a valid number
    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber) || priceNumber <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price (numbers only)');
      return;
    }

    // Create a new menu item object
    const newMenuItem: MenuItem = {
      id: Date.now().toString(), // Generate unique ID using timestamp
      dishName: dishName.trim(),
      description: description.trim(),
      course: course,
      price: priceNumber.toFixed(2), // Format price to 2 decimal places
    };

    // Add the new item to the menuItems array
    setMenuItems([...menuItems, newMenuItem]);

    // Clear all input fields after adding (reset form)
    setDishName('');
    setDescription('');
    setCourse('Starters');
    setPrice('');

    // Show success message
    Alert.alert('Success', `${dishName} has been added to the menu!`);
  };

  /**
   * FUNCTION: renderMenuItem
   * Renders each individual menu item in the FlatList
   * @param item - The menu item to render
   */
  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.menuItemCard}>
      <View style={styles.menuItemHeader}>
        <Text style={styles.dishName}>{item.dishName}</Text>
        <Text style={styles.price}>R{item.price}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      <View style={styles.courseBadge}>
        <Text style={styles.courseText}>{item.course}</Text>
      </View>
    </View>
  );

  // MAIN RENDER
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />
      
      {/* HEADER SECTION */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Christoffel's Menu</Text>
        <Text style={styles.headerSubtitle}>Private Chef Menu Management</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* ADD DISH FORM SECTION */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Add New Dish</Text>
          
          {/* Dish Name Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Dish Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Grilled Salmon"
              placeholderTextColor="#999"
              value={dishName}
              onChangeText={setDishName}
            />
          </View>

          {/* Description Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Brief description of the dish"
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Course Picker */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Course</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={course}
                onValueChange={(itemValue) => setCourse(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Starters" value="Starters" />
                <Picker.Item label="Mains" value="Mains" />
                <Picker.Item label="Desserts" value="Desserts" />
              </Picker>
            </View>
          </View>

          {/* Price Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Price (R)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 125.00"
              placeholderTextColor="#999"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
            />
          </View>

          {/* Add Dish Button */}
          <TouchableOpacity style={styles.addButton} onPress={handleAddDish}>
            <Text style={styles.addButtonText}>+ Add Dish to Menu</Text>
          </TouchableOpacity>
        </View>

        {/* MENU DISPLAY SECTION */}
        <View style={styles.menuSection}>
          <View style={styles.menuHeader}>
            <Text style={styles.sectionTitle}>Current Menu</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{menuItems.length} Dishes</Text>
            </View>
          </View>

          {/* Display message if no items yet */}
          {menuItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No dishes added yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Add your first dish using the form above
              </Text>
            </View>
          ) : (
            // Display menu items using FlatList
            <FlatList
              data={menuItems}
              renderItem={renderMenuItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false} // Disable FlatList scroll since we're in a ScrollView
              contentContainerStyle={styles.listContainer}
            />
          )}
        </View>

        {/* TOTAL COUNT FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Total Menu Items: <Text style={styles.footerCount}>{menuItems.length}</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/**
 * STYLES SECTION
 * All styling for the app using React Native StyleSheet
 * Color scheme: Warm, professional chef's palette with golds, browns, and creams
 */
const styles = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8', // Warm cream background
  },

  // Header styles
  header: {
    backgroundColor: '#2C1810', // Rich dark brown
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D4AF37', // Gold color
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8D5B7',
    textAlign: 'center',
    marginTop: 5,
  },

  // Content area
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // Form section
  formSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C1810',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A4A4A',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },

  // Add button
  addButton: {
    backgroundColor: '#D4AF37', // Gold
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: '#2C1810',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Menu section
  menuSection: {
    marginTop: 25,
    marginBottom: 20,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  countBadge: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  countText: {
    color: '#2C1810',
    fontWeight: 'bold',
    fontSize: 12,
  },

  // Menu item card
  listContainer: {
    paddingBottom: 10,
  },
  menuItemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  menuItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dishName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C1810',
    flex: 1,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginLeft: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  courseBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5F1E8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  courseText: {
    fontSize: 12,
    color: '#8B6914',
    fontWeight: '600',
  },

  // Empty state
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#BBB',
    marginTop: 8,
    textAlign: 'center',
  },

  // Footer
  footer: {
    backgroundColor: '#2C1810',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  footerText: {
    fontSize: 16,
    color: '#E8D5B7',
  },
  footerCount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
});