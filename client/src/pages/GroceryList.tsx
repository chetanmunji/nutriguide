import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Share2, Printer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface GroceryItem {
  id: number;
  name: string;
  quantity: string;
  checked: boolean;
}

interface GroceryCategory {
  category: string;
  items: GroceryItem[];
}

export default function GroceryList() {
  const { toast } = useToast();

  // TODO: remove mock functionality
  const [groceries, setGroceries] = useState<GroceryCategory[]>([
    {
      category: "Produce",
      items: [
        { id: 1, name: "Spinach", quantity: "2 bunches", checked: false },
        { id: 2, name: "Tomatoes", quantity: "500g", checked: false },
        { id: 3, name: "Avocados", quantity: "3 pieces", checked: true },
        { id: 4, name: "Bananas", quantity: "6 pieces", checked: false },
      ],
    },
    {
      category: "Protein",
      items: [
        { id: 5, name: "Chicken Breast", quantity: "1kg", checked: false },
        { id: 6, name: "Salmon Fillet", quantity: "400g", checked: false },
        { id: 7, name: "Greek Yogurt", quantity: "2 tubs", checked: true },
        { id: 8, name: "Eggs", quantity: "12 pieces", checked: false },
      ],
    },
    {
      category: "Grains",
      items: [
        { id: 9, name: "Brown Rice", quantity: "1kg", checked: false },
        { id: 10, name: "Quinoa", quantity: "500g", checked: false },
        { id: 11, name: "Whole Wheat Bread", quantity: "1 loaf", checked: true },
      ],
    },
    {
      category: "Pantry",
      items: [
        { id: 12, name: "Olive Oil", quantity: "1 bottle", checked: false },
        { id: 13, name: "Almonds", quantity: "200g", checked: false },
        { id: 14, name: "Chia Seeds", quantity: "100g", checked: false },
      ],
    },
  ]);

  const toggleItem = (categoryIndex: number, itemId: number) => {
    setGroceries(
      groceries.map((category, idx) =>
        idx === categoryIndex
          ? {
              ...category,
              items: category.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item
              ),
            }
          : category
      )
    );
  };

  const handleShare = () => {
    console.log("Sharing grocery list");
    toast({
      title: "List Shared",
      description: "Your grocery list has been copied to clipboard.",
    });
  };

  const handlePrint = () => {
    console.log("Printing grocery list");
    window.print();
  };

  const totalItems = groceries.reduce((acc, cat) => acc + cat.items.length, 0);
  const checkedItems = groceries.reduce(
    (acc, cat) => acc + cat.items.filter((item) => item.checked).length,
    0
  );

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Grocery List</h1>
            <p className="text-muted-foreground">
              {checkedItems} of {totalItems} items completed
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleShare} data-testid="button-share">
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handlePrint} data-testid="button-print">
              <Printer className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <Accordion type="multiple" defaultValue={groceries.map((_, idx) => `item-${idx}`)}>
              {groceries.map((category, categoryIndex) => {
                const categoryChecked = category.items.filter((item) => item.checked).length;
                const categoryTotal = category.items.length;
                
                return (
                  <AccordionItem key={categoryIndex} value={`item-${categoryIndex}`}>
                    <AccordionTrigger className="px-6 hover:no-underline" data-testid={`accordion-${category.category.toLowerCase()}`}>
                      <div className="flex items-center justify-between w-full pr-4">
                        <span className="font-semibold">{category.category}</span>
                        <span className="text-sm text-muted-foreground">
                          {categoryChecked}/{categoryTotal}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <div className="space-y-3">
                        {category.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 p-3 border rounded-lg hover-elevate"
                          >
                            <Checkbox
                              id={`item-${item.id}`}
                              checked={item.checked}
                              onCheckedChange={() => toggleItem(categoryIndex, item.id)}
                              data-testid={`checkbox-item-${item.id}`}
                            />
                            <label
                              htmlFor={`item-${item.id}`}
                              className={`flex-1 cursor-pointer ${
                                item.checked ? "line-through text-muted-foreground" : ""
                              }`}
                            >
                              <div className="font-medium">{item.name}</div>
                              <div className="text-sm text-muted-foreground">{item.quantity}</div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
