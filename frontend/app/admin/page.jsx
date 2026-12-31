"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
//api
import {
  useGetCategoriesQuery,
  useCreateCategorieItemMutation,
  useEditMenuItemMutation,
  useEditCategorieItemMutation,
  useDeleteCategorieItemMutation,
  useGetMenuQuery,
  useCreateMenuItemMutation,
  useDeleteMenuItemMutation,
} from "@/store/api";
//slices
import { logout } from "@/store/authSlice";
//components
import AdminPopup from "@/components/admin/AdminPopup";
import AdminCardList from "@/components/admin/AdminCardList";
import AdminCategoriesList from "@/components/admin/AdminCategoriesList";
//img
import { FaPlus } from "react-icons/fa";
import { ImExit } from "react-icons/im";
import { BiSolidCategory } from "react-icons/bi";
import AdminCategoriesPopup from "@/components/admin/AdminCategoriesPopup";

export default function AdminPage() {
  const token = useSelector((state) => state.auth.token);
  const router = useRouter();
  const dispatch = useDispatch();
  const [isMode, setIsMode] = React.useState("edit");
  const [searchText, setSearchText] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [showCategoriePopup, setShowCategoriePopup] = React.useState(false);
  const [showPopup, setShowPopup] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const initialCategoriesForm = {
    name: "",
    description: "",
    image_url: "",
    ordering: 0,
  };

  const initialMenuForm = {
    name: "",
    category_id: 0,
    description: "",
    price: 0,
    image_url: null,
    is_available: true,
    is_new: false,
    ingredients: "",
    portion_size: "",
    ordering: 0,
  };

  const [createCategorieForm, setCreateCategorieForm] = React.useState(
    initialCategoriesForm,
  );
  const [createEditForm, setCreateEditForm] = React.useState(initialMenuForm);
  const { data: menuItems, isLoading, isError, error } = useGetMenuQuery();
  const { data: cetegoriesItems, isLoading: loadingCategories } =
    useGetCategoriesQuery();
  const [createMenuItem, { isLoading: loadingCreateMenuItem }] =
    useCreateMenuItemMutation();
  const [editMenuItem, { isLoading: loadingEditMenuItem }] =
    useEditMenuItemMutation();
  const [deleteMenuItem] = useDeleteMenuItemMutation();
  const [createCategorieItem, { isLoading: loadingcCeateCategorieItem }] =
    useCreateCategorieItemMutation();
  const [editCategorieItem, { isLoading: loadingEditCategorieItem }] =
    useEditCategorieItemMutation();
  const [deleteCategorieItem] = useDeleteCategorieItemMutation();

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchText]);

  React.useEffect(() => {
    if (!token) {
      router.push("/admin/login");
    }
  }, [token, router]);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/admin/login");
  };

  const filteredItems = React.useMemo(() => {
    if (!menuItems) return [];

    const lowerSearch = debouncedSearch.toLowerCase().trim();
    return menuItems.filter((item) =>
      item.name.toLowerCase().includes(lowerSearch),
    );
  }, [menuItems, debouncedSearch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCreateEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangeCategorie = (e) => {
    const { name, value } = e.target;

    setCreateCategorieForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangeFile = async (e) => {
    const { name, files } = e.target;

    if (name === "image_url" && files && files[0]) {
      const formData = new FormData();
      formData.append("file", files[0]);
      formData.append("upload_preset", "bunker");
      formData.append("folder", "menu");

      setUploading(true);
      try {
        const res = await fetch(
          "https://api.cloudinary.com/v1_1/dhozoa8m9/image/upload",
          {
            method: "POST",
            body: formData,
          },
        );

        const data = await res.json();

        if (data.secure_url) {
          setCreateEditForm((prev) => ({
            ...prev,
            image_url: data.secure_url,
          }));
        } else {
          throw new Error("Cloudinary upload failed");
        }
      } catch (error) {
        console.error("Помилка завантаження фото:", error);
        toast.error("Не вдалося завантажити фото");
      } finally {
        setUploading(false);
      }
    }
  };

  // Поля форми дають рядки, а API чекає числа
  const prepareMenuItem = (form) => {
    const { id, created_at, ...item } = form;
    const price = Number(item.price);

    if (!item.name.trim()) {
      toast.error("Вкажіть назву");
      return null;
    }
    if (!Number(item.category_id)) {
      toast.error("Виберіть категорію");
      return null;
    }
    if (!(price > 0)) {
      toast.error("Вкажіть ціну");
      return null;
    }

    return {
      ...item,
      name: item.name.trim(),
      price,
      category_id: Number(item.category_id),
      ordering: Number(item.ordering) || 0,
      image_url: item.image_url || null,
    };
  };

  const prepareCategorie = (form) => {
    const { id, ...categorie } = form;

    if (!categorie.name.trim()) {
      toast.error("Вкажіть назву категорії");
      return null;
    }

    return {
      ...categorie,
      name: categorie.name.trim(),
      ordering: Number(categorie.ordering) || 0,
    };
  };

  const handleCreateMenuItem = async () => {
    const item = prepareMenuItem(createEditForm);
    if (!item) return;

    try {
      await createMenuItem(item).unwrap();
      toast.success("Позиція успішно додана!");
      setShowPopup(false);
    } catch (err) {
      toast.error("Помилка при додаванні");
      console.error("Помилка створення позиції:", err);
    }
  };

  const handleEditMenuItem = async (id) => {
    const item = prepareMenuItem(createEditForm);
    if (!item) return;

    try {
      await editMenuItem({
        id,
        updatedMenuItem: item,
      }).unwrap();
      toast.success("Позицію змінено!");
      setShowPopup(false);
    } catch (err) {
      toast.error("Помилка при редагуванні");
      console.error("Помилка редагування позиції:", err);
    }
  };

  const handleDeleteMenuItem = async (id) => {
    try {
      await deleteMenuItem(id).unwrap();
      toast.success("Позицію видалено!");
    } catch (err) {
      toast.error("Помилка при видалені");
      console.error("Помилка при видалені:", err);
    }
  };

  const handleCreateCategorieItem = async () => {
    const categorie = prepareCategorie(createCategorieForm);
    if (!categorie) return;

    try {
      await createCategorieItem(categorie).unwrap();
      toast.success("Категорія успішно додана!");
      setShowCategoriePopup(false);
    } catch (err) {
      toast.error("Помилка при додаванні");
      console.error("Помилка створення категорії:", err);
    }
  };

  const handleEditCategorieItem = async (id) => {
    const categorie = prepareCategorie(createCategorieForm);
    if (!categorie) return;

    try {
      await editCategorieItem({
        id,
        updatedCategorieItem: categorie,
      }).unwrap();
      toast.success("Категорію змінено!");
      setShowCategoriePopup(false);
    } catch (err) {
      toast.error("Помилка при редагуванні");
      console.error("Помилка редагування категорії:", err);
    }
  };

  const handleDeleteCategorieItem = async (id) => {
    try {
      await deleteCategorieItem(id).unwrap();
      toast.success("Категорію видалено!");
    } catch (err) {
      toast.error("Помилка при видалені");
      console.error("Помилка при видалені:", err);
    }
  };

  if (!mounted || !token) return <main className="min-h-[70vh]" />;

  return (
    <>
      <main className="min-h-[70vh] pt-[104px] pb-16">
        {showCategoriePopup && (
          <AdminCategoriesPopup
            isMode={isMode}
            createCategorieForm={createCategorieForm}
            setShowCategoriePopup={setShowCategoriePopup}
            loadingcCeateCategorieItem={loadingcCeateCategorieItem}
            loadingEditCategorieItem={loadingEditCategorieItem}
            handleChangeCategorie={handleChangeCategorie}
            handleCreateCategorieItem={handleCreateCategorieItem}
            handleEditCategorieItem={handleEditCategorieItem}
          />
        )}
        {showPopup && (
          <AdminPopup
            isMode={isMode}
            setShowPopup={setShowPopup}
            createEditForm={createEditForm}
            handleChange={handleChange}
            handleChangeFile={handleChangeFile}
            cetegoriesItems={cetegoriesItems}
            loadingCategories={loadingCategories}
            loadingCreateMenuItem={loadingCreateMenuItem}
            loadingEditMenuItem={loadingEditMenuItem}
            setCreateEditForm={setCreateEditForm}
            handleCreateMenuItem={handleCreateMenuItem}
            handleEditMenuItem={handleEditMenuItem}
            uploading={uploading}
          />
        )}
        <div className="container">
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 min-h-[48px] bg-primary text-dark font-bold rounded-xl duration-300 active:scale-95"
                  onClick={() => {
                    setIsMode("add");
                    setCreateEditForm(initialMenuForm);
                    setShowPopup(true);
                  }}
                >
                  <FaPlus /> Позиція
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 min-h-[48px] bg-gray rounded-xl duration-300 active:scale-95"
                  onClick={() => {
                    setIsMode("add");
                    setCreateCategorieForm(initialCategoriesForm);
                    setShowCategoriePopup(true);
                  }}
                >
                  <BiSolidCategory /> Категорія
                </button>
              </div>
              <button
                type="button"
                aria-label="Вийти"
                className="p-4 bg-red rounded-xl duration-300 active:scale-95"
                onClick={handleLogout}
              >
                <ImExit />
              </button>
            </div>
            <AdminCategoriesList
              setIsMode={setIsMode}
              cetegoriesItems={cetegoriesItems}
              loadingCategories={loadingCategories}
              handleDeleteCategorieItem={handleDeleteCategorieItem}
              setCreateCategorieForm={setCreateCategorieForm}
              setShowCategoriePopup={setShowCategoriePopup}
            />
            <AdminCardList
              setIsMode={setIsMode}
              menuItems={filteredItems}
              isLoading={isLoading}
              isError={isError}
              error={error}
              searchText={searchText}
              setSearchText={setSearchText}
              setShowPopup={setShowPopup}
              setCreateEditForm={setCreateEditForm}
              handleDeleteMenuItem={handleDeleteMenuItem}
            />
          </div>
        </div>
      </main>
    </>
  );
}
